// The demo's two pages: every component class with its states, and the classes together on an
// app screen. `npm run demo` builds them (scripts/build-demo.mjs). test/demo.test.js fails when a
// component class in tailwind.css is missing here.

const icon = (path, cls = "") =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="${cls}" aria-hidden="true">${path}</svg>`;
const close = icon('<path d="M6 6l12 12M18 6L6 18"/>', "size-5");
const plus = icon('<path d="M12 5v14M5 12h14"/>');
const alert = icon('<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>');

const badge = (tone, label) => `<span class="status-${tone}">${label}</span>`;
const each = (list, render) => list.map(render).join("\n");

const LINKS = [
  ["index.html", "Components"],
  ["board.html", "App Screen"],
  ["email-incident.html", "Incident Email"],
  ["email-digest.html", "Digest Email"],
  ["email-simple.html", "Simple Email"],
];

// The theme is a query parameter, so a link can point at one mode. Without it, the OS decides.
const HEAD_SCRIPT = `
const theme = new URLSearchParams(location.search).get("theme");
if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme;
if (new URLSearchParams(location.search).get("density") === "field") document.documentElement.dataset.density = "field";`;

const BODY_SCRIPT = `
const params = new URLSearchParams(location.search);
const themePicker = document.querySelector("#theme");
themePicker.value = ["light", "dark"].includes(params.get("theme")) ? params.get("theme") : "";
themePicker.addEventListener("change", () => {
  if (themePicker.value) params.set("theme", themePicker.value);
  else params.delete("theme");
  location.search = params;
});
const densityPicker = document.querySelector("#density");
densityPicker.checked = params.get("density") === "field";
densityPicker.addEventListener("change", () => {
  if (densityPicker.checked) params.set("density", "field");
  else params.delete("density");
  location.search = params;
});
// showModal() makes everything outside the dialog inert, so the toasts move in with it.
const region = document.querySelector(".toast-region");
const openDialog = (dialog) => {
  dialog.showModal();
  if (!region) return;
  dialog.append(region);
  dialog.addEventListener("close", () => document.body.append(region), { once: true });
};
// Keep the chosen theme and size when moving between the demo's own pages.
for (const a of document.querySelectorAll("a[data-page]")) a.search = location.search;
for (const box of document.querySelectorAll("[data-indeterminate]")) box.indeterminate = true;
document.addEventListener("click", (event) => {
  const el = event.target.closest("button, a");
  if (!el || el.disabled) return;
  if (el.matches('a[href="#"]')) event.preventDefault();
  if (el.matches("[role=switch]")) el.setAttribute("aria-checked", el.getAttribute("aria-checked") !== "true");
  if (el.matches("[aria-pressed]"))
    for (const item of el.parentElement.children) if (item.hasAttribute("aria-pressed")) item.setAttribute("aria-pressed", item === el);
  if (el.dataset.dialog) openDialog(document.getElementById(el.dataset.dialog));
  if (el.matches("[data-close]")) el.closest("dialog").close();
  if (el.matches("[data-dismiss]")) el.closest("[data-toast]").remove();
  if (el.dataset.toastFrom) region.append(document.getElementById(el.dataset.toastFrom).content.cloneNode(true));
  if (el.matches("[data-busy]") && el.getAttribute("aria-busy") !== "true") {
    const label = el.querySelector("[data-label]"), before = label.textContent;
    el.setAttribute("aria-busy", "true");
    label.textContent = el.dataset.busy;
    setTimeout(() => { el.removeAttribute("aria-busy"); label.textContent = before; }, 2000);
  }
});`;

const demoBar = (current) => `<div class="flex flex-wrap items-center gap-4 border-b border-border bg-card px-6 py-3 text-sm">
<nav class="flex flex-wrap gap-4" aria-label="Demo pages">
${each(LINKS, ([href, label]) => `<a href="${href}" data-page class="text-accent-fg underline hover:text-accent-fg-hover"${href === current ? ' aria-current="page"' : ""}>${label}</a>`)}
</nav>
<label class="flex items-center gap-2">Theme <select id="theme" class="field-input field-sm w-auto"><option value="">System</option><option value="light">Light</option><option value="dark">Dark</option></select></label>
<label class="field-choice"><input id="density" type="checkbox" class="field-check">Field size (gloves)</label>
</div>`;

const page = (file, title, body) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} · Scene Ready Design System</title>
<link rel="icon" href="assets/scene-ready-favicon.svg">
<script>${HEAD_SCRIPT}</script>
<link rel="stylesheet" href="fonts/fonts.css">
<link rel="stylesheet" href="demo.css">
</head>
<body class="bg-page font-sans text-primary">
${demoBar(file)}
${body}
<script>${BODY_SCRIPT}</script>
</body>
</html>
`;

const section = (title, body) => `<section class="card"><h2 class="card-header">${title}</h2>
<div class="flex flex-wrap items-center gap-4">
${body}
</div></section>`;

const BUTTONS = [
  ["btn-primary", "Save Preplan", plus],
  ["btn-secondary", "View Details", ""],
  ["btn-outline", "Cancel", ""],
  ["btn-ghost", "Filter", ""],
  ["btn-danger", "Remove", ""],
  ["btn-danger-confirm", "Remove Unit", ""],
];
const SIZES = ["btn-sm", "btn-md", "btn-lg"];
const STATUSES = [
  ["success", "On Duty"], ["warning", "Responding"], ["brand", "On Scene"], ["neutral", "Off Duty"],
  ["info", "In Training"], ["danger", "Out of Service"], ["info", "Dispatched"], ["warning", "En Route"],
  ["info", "Staging"], ["brand", "At Patient"], ["warning", "Transporting"], ["info", "At Hospital"], ["neutral", "Cleared"],
];
const BANNERS = [
  ["success", "Engine 3 passed its pump test", "The result is on its maintenance record."],
  ["warning", "Ladder 1 pump test is due in 3 days", "Schedule the test to keep it in service."],
  ["danger", "Tanker 4 is out of service", "Its brake inspection failed."],
  ["info", "B Shift starts at 18:00", "Four of five positions are filled."],
  ["neutral", "Station 5 is closed", "Its crew runs from Station 3."],
];
const TOASTS = [
  ["success", "Tanker 4 removed.", "Its maintenance history is kept.", "Undo"],
  ["warning", "Saved on this device only.", "It syncs when you're back online.", ""],
  ["danger", "Couldn't save the roster.", "Check your connection.", "Retry"],
  ["info", "Roster updated.", "B Shift changed one position.", ""],
];
const CHECKS = [
  ["Notify the crew", 'type="checkbox" checked'],
  ["Post to the station board", 'type="checkbox"'],
  ["All apparatus", 'type="checkbox" data-indeterminate'],
  ["Waiver signed", 'type="checkbox" aria-invalid="true"'],
  ["Locked by the chief", 'type="checkbox" checked disabled'],
  ["Day shift", 'type="radio" name="shift" checked'],
  ["Night shift", 'type="radio" name="shift"'],
];
const TYPE = ["5xl", "4xl", "3xl", "2xl", "xl", "lg", "base", "sm", "xs"];

const field = (id, label, control, extra = "") =>
  `<div><label class="field-label" for="${id}">${label}</label>${control}${extra}</div>`;
const segmented = (label, items, on, grid = "") =>
  `<div class="segmented${grid}" role="group" aria-label="${label}">${each(items, (item, i) => `<button class="segmented-item" aria-pressed="${i === on}">${item}</button>`)}</div>`;
const toggle = (id, label, attrs) =>
  `<span class="inline-flex items-center gap-2"><button role="switch" class="switch" ${attrs} aria-labelledby="${id}"></button><span id="${id}" class="text-sm">${label}</span></span>`;
const modal = (id, size, title, body, footer) => `<dialog id="${id}" class="modal-panel ${size}" aria-labelledby="${id}-title">
<div class="modal-header"><h2 id="${id}-title">${title}</h2><button class="btn-ghost btn-sm" aria-label="Close" data-close>${close}</button></div>
${body}
<div class="modal-footer">${footer}</div></dialog>`;
const cancel = '<button class="btn-outline" data-close>Cancel</button>';

const REMOVE_BODY = `<p class="mb-4 text-secondary-elevated">Tanker 4 leaves the board. Its maintenance history is kept.</p>
${field("reason", "Reason", '<input id="reason" class="field-input" aria-invalid="true" aria-describedby="reason-error">', `<p id="reason-error" class="field-error">${alert}Enter a reason for the maintenance record.</p>`)}`;
const removeDialog = modal("remove", "modal-sm", "Remove Tanker 4", REMOVE_BODY, `${cancel}<button class="btn-danger-confirm" data-close>Remove Unit</button>`);

const LONG_FIELDS = ["Unit number", "Type", "Station", "Year", "Make", "Model", "Serial number", "Pump capacity", "Tank size", "Seats", "Radio ID", "Notes"];
const longDialog = (id, size, toasts = true) =>
  modal(id, size, "Add Apparatus", `<div class="grid gap-4">${each(LONG_FIELDS, (label, i) => field(`${id}-${i}`, label, `<input id="${id}-${i}" class="field-input">`))}</div>`, `${toasts ? '<button class="btn-ghost" data-toast-from="toast-warning">Save Draft</button>' : ""}${cancel}<button class="btn-primary" data-close>Add Apparatus</button>`);

const components = page("index.html", "Components", `<main class="mx-auto grid max-w-(--content-max-width) grid-cols-[minmax(0,1fr)] gap-6 p-4 sm:p-6">
<h1 class="text-4xl font-bold text-brand">Components</h1>
${each(SIZES, (size) => section(`Buttons: ${size}`, each(BUTTONS, ([cls, label, svg]) => `<button class="${cls} ${size}">${svg}${label}</button>`) + `<button class="btn-primary ${size}" disabled>Disabled</button>`))}
${section("Busy Buttons and Loading", `<button class="btn-primary" data-busy="Saving…">${plus}<span data-label>Press to Save</span></button>
${each(BUTTONS, ([cls, , svg]) => `<button class="${cls}" aria-busy="true">${svg}Saving…</button>`)}
<span class="inline-flex items-center gap-2 text-secondary" role="status"><span class="spinner" aria-hidden="true"></span>Loading crew…</span>
<div class="grid w-full max-w-64 gap-2" aria-hidden="true"><div class="skeleton h-4"></div><div class="skeleton h-4 w-2/3"></div></div>`)}
${section("Status Badges", each(STATUSES, (status) => badge(...status)))}
${section("Status Badges: status-lg", each(STATUSES, ([tone, label]) => badge(`${tone} status-lg`, label)))}
${section("On Navy", `<div class="on-navy flex w-full flex-wrap items-center gap-4 rounded-lg bg-navy-700 p-4">${each(BUTTONS, ([cls, label, svg]) => `<button class="${cls}">${svg}${label}</button>`)}<button class="btn-ghost" disabled>Disabled</button><label class="field-choice"><input type="checkbox" class="field-check" checked>Notify the crew</label>${badge("brand", "On Scene")}<div class="rounded-lg bg-elevated p-2"><button class="btn-ghost">Menu Item</button></div></div>`)}
${section("Fields", `<div class="grid w-full grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-3">
${field("station", "Station", '<input id="station" class="field-input" placeholder="Station 3" aria-describedby="station-help">', '<p id="station-help" class="field-help">Shown on the crew board and in exports.</p>')}
${field("shift-end", "Shift end", '<input id="shift-end" class="field-input" aria-invalid="true" aria-describedby="shift-end-error" value="06:00">', `<p id="shift-end-error" class="field-error">${alert}Shift end time must be after start time.</p>`)}
${field("unit", "Unit number", '<input id="unit" class="field-input" disabled value="Engine 3">')}
${field("type", "Apparatus type", '<select id="type" class="field-input"><option>Engine</option><option>Ladder</option></select>')}
${field("large", "Large input", '<input id="large" class="field-input field-lg" value="Rescue 1">')}
${field("small", "Small input", '<input id="small" class="field-input field-sm" value="Rescue 1">')}
${field("certificate", "Certificate", '<input id="certificate" type="file" class="field-file">')}
${field("notes", "Notes", '<textarea id="notes" class="field-input" placeholder="Hydrant locations, access, hazards"></textarea>')}
</div>`)}
${section("Checkboxes and Radio Buttons", each(CHECKS, ([label, attrs]) => `<label class="field-choice"><input class="field-check" ${attrs}>${label}</label>`))}
${section("Segmented Controls and Switches", `${segmented("View", ["Day", "Week", "Month"], 0)}
${segmented("Day of the week", ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], 1, " segmented-grid grid-cols-4 sm:grid-cols-7")}
${segmented("Incident type", ["Structure Fire", "Medical", "MVA", "Rescue", "Hazmat", "Wildland"], 0, " segmented-grid grid-cols-2 sm:grid-cols-3")}
${toggle("push", "Push alerts", 'aria-checked="true"')}
${toggle("sms", "SMS alerts", 'aria-checked="false"')}
${toggle("digest", "Email digest", 'aria-checked="false" disabled')}`)}
${section("Counts", `<span class="count">4</span><span class="count-info">12</span><span class="count-warning">7</span><span class="count-danger">99+</span>
<button class="btn-outline">Alerts <span class="count-danger">3</span></button><button class="btn-ghost">Messages <span class="count-info">8</span></button>`)}
${section("Banners", each(BANNERS, ([tone, title, detail]) => `<div class="banner-${tone} w-full">${alert}<div><p class="font-semibold">${title}</p><p class="text-secondary-on-status">${detail}</p></div></div>`))}
${section("Toasts", each(TOASTS, ([tone]) => `<button class="btn-outline" data-toast-from="toast-${tone}">Show ${tone[0].toUpperCase() + tone.slice(1)} Toast</button>`))}
${section("Modals", `<button class="btn-danger" data-dialog="remove">Remove Tanker 4</button>
<button class="btn-outline" data-dialog="long-md">Long Form, modal-md</button><button class="btn-outline" data-dialog="long-lg">Long Form, modal-lg</button>`)}
<a href="#" class="card-interactive"><p class="text-lg font-semibold text-brand">Interactive Card</p><p class="text-secondary">Engine 3, Station 3</p></a>
<section class="card"><h2 class="card-header">Card with a Footer</h2><p>Next pump test: 28 Dec 2026.</p><div class="card-footer"><button class="btn-outline">Reschedule</button></div></section>
${section("Type Scale", `<div class="grid grid-cols-[minmax(0,1fr)] gap-2">
${each(TYPE, (size) => `<p class="text-${size}${["base", "sm", "xs"].includes(size) ? "" : " font-bold text-brand"}">text-${size}: Engine 3 is on scene</p>`)}
<p>Body with a <a href="#" class="text-accent-fg underline hover:text-accent-fg-hover">link to the preplan</a>. <span class="text-secondary">Secondary, 14:32.</span> <span class="text-tertiary">Decorative.</span></p></div>`)}
</main>
${each(TOASTS, ([tone, title, detail, action]) => `<template id="toast-${tone}"><div class="toast-${tone}" data-toast>${alert}<div class="flex-1"><p class="font-bold">${title}</p><p class="text-secondary-elevated">${detail}</p></div>${action ? `<button class="btn-ghost btn-sm" data-dismiss>${action}</button>` : ""}<button class="btn-ghost btn-sm" aria-label="Dismiss" data-dismiss>${close}</button></div></template>`)}
<div class="toast-region" role="status"></div>
${removeDialog}
${longDialog("long-md", "modal-md")}
${longDialog("long-lg", "modal-lg")}`);

const UNITS = [
  ["Engine 3", "brand", "On Scene", "Structure Fire", "14:32", "4"],
  ["Ladder 1", "warning", "En Route", "Structure Fire", "14:35", "3"],
  ["Medic 2", "warning", "Transporting", "Medical", "14:11", "2"],
  ["Rescue 1", "info", "Staging", "Structure Fire", "14:38", "5"],
  ["Tanker 4", "danger", "Out of Service", "—", "—", "—"],
  ["Brush 6", "neutral", "Cleared", "Wildland", "13:50", "2"],
];
const NAV = ["Apparatus", "Crew", "Preplans", "Incidents", "Gear"];

const board = page("board.html", "App Screen", `<div class="env-strip" aria-hidden="true"></div>
<div class="flex min-h-screen">
<aside class="on-navy hidden w-(--sidebar-width) shrink-0 bg-sidebar text-white lg:block">
<div class="flex h-(--topbar-height) items-center gap-2 px-4"><img src="assets/scene-ready-icon-reversed.svg" class="size-8" alt=""><span class="font-condensed text-lg font-bold uppercase tracking-eyebrow">Scene Ready</span><span class="env-chip">Dev</span></div>
<nav aria-label="Main">${each(NAV, (name, i) => `<a href="#" class="flex h-11 items-center justify-between px-4 text-sm focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus-ring ${i ? "font-medium text-white/70 hover:bg-white/10" : "border-l-3 border-red-300 bg-white/10 font-semibold"}"${i ? "" : ' aria-current="page"'}>${name}${name === "Incidents" ? '<span class="count-danger">2</span>' : ""}</a>`)}</nav>
</aside>
<div class="min-w-0 flex-1">
<header class="sticky top-0 z-header flex h-(--topbar-height) items-center justify-between border-b border-border bg-card px-6"><span class="font-semibold text-brand">Station 3</span><button class="btn-ghost">B Shift</button></header>
<main class="grid grid-cols-[minmax(0,1fr)] gap-6 p-4 sm:p-6">
<div class="flex flex-wrap items-center justify-between gap-4"><h1 class="text-4xl font-bold text-brand">Apparatus</h1><div class="flex flex-wrap gap-2"><button class="btn-danger" data-dialog="remove">Remove</button><button class="btn-outline">Filter</button><button class="btn-primary" data-dialog="add">${plus}Add Apparatus</button></div></div>
<div class="banner-warning">${alert}<div><p class="font-semibold">Ladder 1 pump test is due in 3 days</p><p class="text-secondary-on-status">Schedule the test to keep it in service.</p></div></div>
<div class="card overflow-x-auto p-0" tabindex="0" role="region" aria-label="Apparatus status"><table class="w-full text-left text-sm">
<thead class="bg-page font-condensed text-xs uppercase tracking-caps text-secondary"><tr>${each(["Unit", "Status", "Incident", "Updated", "Crew"], (h) => `<th scope="col" class="px-4 py-3 font-semibold">${h}</th>`)}</tr></thead>
<tbody>${each(UNITS, ([unit, tone, label, ...cells]) => `<tr class="border-t border-border hover:bg-hover"><td class="px-4 py-3 font-semibold">${unit}</td><td class="px-4 py-3">${badge(`${tone} status-lg`, label)}</td>${each(cells, (cell, i) => `<td class="px-4 py-3${i ? " font-mono font-medium" : ""}${cell === "—" ? " text-secondary" : ""}">${cell}</td>`)}</tr>`)}</tbody>
</table></div>
</main></div></div>
${removeDialog}
${longDialog("add", "modal-md", false)}`);

export const PAGES = { "index.html": components, "board.html": board };

/** Every class name the pages use, templates included. */
export const CLASSES = [
  ...new Set(Object.values(PAGES).flatMap((html) => [...html.matchAll(/class="([^"]*)"/g)].flatMap((m) => m[1].split(/\s+/).filter(Boolean)))),
];

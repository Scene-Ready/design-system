#!/usr/bin/env node
// Checks WCAG 2.2 contrast for the design system, two ways:
//
// 1. Token pairings. Resolves tokens.css in light and dark mode (translucent
//    colours are composited over the surface they sit on) and checks every
//    text/surface pairing the guide allows against its minimum.
// 2. The guide's table. Recomputes every row of "Verified contrast pairings" in
//    BRANDING.md and fails if a printed ratio is off, so the table can't drift.
//
// Run with `npm run check`. Ratios use the WCAG 2.x relative-luminance formula.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const strip = (css) => css.replace(/\/\*[\s\S]*?\*\//g, "");
const tokensCss = strip(readFileSync(join(root, "tokens.css"), "utf8"));

function block(selectorPattern) {
  const m = tokensCss.match(new RegExp(`${selectorPattern}\\s*\\{([\\s\\S]*?)\\n\\}`));
  if (!m) throw new Error(`check-contrast: no ${selectorPattern} block in tokens.css`);
  return Object.fromEntries([...m[1].matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map((x) => [x[1], x[2].trim()]));
}
const light = block(":root");
const dark = { ...light, ...block("\\[data-theme='dark'\\]") };

function resolve(name, theme, seen = new Set()) {
  if (seen.has(name)) throw new Error(`check-contrast: ${name} refers to itself`);
  seen.add(name);
  const value = theme[name];
  if (value === undefined) throw new Error(`check-contrast: ${name} is not defined`);
  const ref = value.match(/^var\((--[\w-]+)\)$/);
  return ref ? resolve(ref[1], theme, seen) : value;
}

function parse(value) {
  const hex = value.match(/^#([0-9a-f]{6})$/i);
  if (hex) return [0, 2, 4].map((i) => parseInt(hex[1].slice(i, i + 2), 16)).concat(1);
  const rgba = value.match(/^rgba\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*\)$/);
  if (rgba) return rgba.slice(1).map(Number);
  throw new Error(`check-contrast: can't read colour ${value}`);
}
const over = (fg, bg) => [0, 1, 2].map((i) => fg[i] * fg[3] + bg[i] * (1 - fg[3])).concat(1);
const luminance = (c) =>
  c
    .slice(0, 3)
    .map((v) => v / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
export function ratio(fg, bg) {
  const [a, b] = [luminance(fg), luminance(bg)].sort((x, y) => y - x);
  return (a + 0.05) / (b + 0.05);
}

// A translucent surface sits on a card, or on the surface named after it ("--bg-hover on
// --bg-page"), which may itself be layered ("--info-surface on --bg-hover on --bg-card");
// a translucent foreground sits on its surface.
function surface(theme, bgSpec) {
  const at = bgSpec.indexOf(" on ");
  const [bgToken, under] = at === -1 ? [bgSpec, "--bg-card"] : [bgSpec.slice(0, at), bgSpec.slice(at + 4)];
  const bg = parse(resolve(bgToken, theme));
  return bg[3] < 1 ? over(bg, surface(theme, under)) : bg;
}
function pair(theme, fgToken, bgSpec) {
  const bg = surface(theme, bgSpec);
  let fg = parse(resolve(fgToken, theme));
  if (fg[3] < 1) fg = over(fg, bg);
  return ratio(fg, bg);
}

const TEXT = 4.5; // WCAG 1.4.3, normal text
const UI = 3; // WCAG 1.4.11, component boundaries and focus indicators
const surfaces = ["--bg-page", "--bg-card"];
// A hovered row or menu item: --bg-hover over the surface it sits on (design-system#45).
const hovered = (...under) => under.map((u) => `--bg-hover on ${u}`);
const STATUSES = ["success", "warning", "danger", "info", "neutral"];

// Each entry: [modes, foreground, backgrounds, minimum].
// Exempt by decision (design-system#10), so not listed:
// - --text-secondary on --bg-elevated: secondary text there is
//   --text-secondary-elevated (design-system#42).
// - --text-accent on a hovered menu item (3.9:1 in dark mode): links on elevated surfaces
//   are --text-accent-elevated (design-system#67).
// --text-tertiary is held to 3:1, not 4.5:1: it is for decorative text only. Placeholders
// and empty-value markers are --text-secondary.
const RULES = [
  [["light", "dark"], "--text-primary", [...surfaces, "--bg-elevated"], TEXT],
  [["light", "dark"], "--text-secondary", surfaces, TEXT],
  [["light", "dark"], "--text-secondary-elevated", ["--bg-elevated"], TEXT],
  [["light", "dark"], "--text-accent-elevated", ["--bg-elevated"], TEXT],
  [["dark"], "--text-tertiary", surfaces, TEXT],
  // Placeholders sit on the input fill.
  [["light", "dark"], "--text-secondary", ["--bg-input"], TEXT],
  [["light", "dark"], "--text-tertiary", [...surfaces, "--bg-elevated", "--bg-input"], UI],
  [["light", "dark"], "--text-brand", surfaces, TEXT],
  // Accent links also sit in menus, popovers and dialogs (design-system#67).
  [["light", "dark"], "--text-accent", [...surfaces, "--bg-elevated"], TEXT],
  [["light", "dark"], "--text-brand-hover", surfaces, TEXT],
  [["light", "dark"], "--text-accent-hover", [...surfaces, "--bg-elevated"], TEXT],
  [["light", "dark"], "--text-inverse", ["--accent", "--accent-hover", "--bg-secondary", "--bg-secondary-hover", "--danger", "--danger-hover", "--bg-sidebar"], TEXT],
  // Status text on its tint (badges, banners, count pills), composited over every surface
  // the tint sits on, plain or hovered (dark tints are translucent), and on the bare
  // page and card (design-system#51).
  ...STATUSES.map((s) => [
    ["light", "dark"],
    `--${s}-fg`,
    [...surfaces, "--bg-elevated", "--bg-sidebar", ...hovered(...surfaces)].map((under) => `--${s}-surface on ${under}`),
    TEXT,
  ]),
  ...STATUSES.map((s) => [["light", "dark"], `--${s}-fg`, surfaces, TEXT]),
  // Status marks (badge dots, strip bars, icons) are non-text: 3:1 on the page and card.
  ...["success", "warning", "danger", "info", "neutral"].map((s) => [["light", "dark"], `--${s}-mark`, surfaces, UI]),
  [["light", "dark"], "--text-brand", ["--brand-surface"], TEXT],
  [["light", "dark"], "--brand-mark", [...surfaces, "--brand-surface"], UI],
  [["light", "dark"], "--focus-ring", [...surfaces, "--bg-elevated"], UI],
  // Navy chrome (on-navy): the sidebar, plain or with its active row's white tint, and the
  // navy bars, which are Navy 700 or 900 in both modes.
  [["light", "dark"], "--focus-ring-on-navy", ["--bg-sidebar", "--navy-700", "--navy-900"], UI],
  // The active nav bar (§9.1).
  [["light", "dark"], "--red-300", ["--bg-sidebar"], UI],
  // The outlined danger button (§9.2): its border and label, at rest and hovered.
  [["light", "dark"], "--danger-mark", ["--bg-elevated"], UI],
  [["light", "dark"], "--danger-fg", ["--bg-elevated"], TEXT],
  // Disabled labels are exempt from 1.4.3, but crews still read what is unavailable.
  [["light", "dark"], "--text-disabled", [...surfaces, "--bg-elevated"].map((under) => `--bg-disabled on ${under}`), UI],
  // The input border is what makes a field (and the segmented group) identifiable, on
  // every surface one can sit on (design-system#52).
  [["light", "dark"], "--border-input", [...surfaces, "--bg-elevated", "--bg-input"], UI],
  // Text on a hovered row (cards, the page) or menu item (elevated surfaces).
  [["light", "dark"], "--text-primary", hovered(...surfaces, "--bg-elevated"), TEXT],
  [["light", "dark"], "--text-secondary", hovered(...surfaces), TEXT],
  [["light", "dark"], "--text-secondary-elevated", hovered("--bg-elevated"), TEXT],
  [["light", "dark"], "--text-accent-elevated", hovered("--bg-elevated"), TEXT],
  [["dark"], "--text-tertiary", hovered(...surfaces), TEXT],
  [["light", "dark"], "--text-brand", hovered(...surfaces, "--bg-elevated"), TEXT],
  [["light", "dark"], "--text-accent", hovered(...surfaces), TEXT],
  [["light", "dark"], "--text-accent-hover", hovered(...surfaces, "--bg-elevated"), TEXT],
  ...["success", "warning", "danger", "info", "neutral"].map((s) => [["light", "dark"], `--${s}-fg`, hovered(...surfaces), TEXT]),
  // Segmented control (§9.2): items sit on the group's --bg-input, plain or hovered;
  // a selected item's text is --text-inverse on the secondary fill (checked above).
  [["light", "dark"], "--text-primary", ["--bg-input", "--bg-hover on --bg-input"], TEXT],
  // Switch (§9.2), off: --neutral-mark draws the thumb and the track's boundary, so it
  // is checked on the track, plain or hovered, and on every surface the track sits on.
  // Not --border-input: that is 2.9:1 on a hovered dark elevated row.
  // On is the secondary fill (BOUNDARIES) with a --text-inverse thumb (checked above
  // as text, which is stricter).
  [["light", "dark"], "--neutral-mark", ["--bg-input", ...hovered(...surfaces, "--bg-elevated"), "--bg-elevated"], UI],
  // Count pills (§9.2): the tints are the status text rule above; the danger count is
  // solid. There is no success count: a count asks for attention, which success doesn't
  // (design-system#47).
  [["light", "dark"], "--text-inverse", ["--danger"], TEXT],
  // Secondary text in a tinted row, banner or panel: --text-secondary-on-status on every
  // status surface and the Brand surface, composited over each surface the tint sits on,
  // plain or hovered (design-system#49).
  ...[...STATUSES, "brand"].map((s) => [
    ["light", "dark"],
    "--text-secondary-on-status",
    [...surfaces, "--bg-elevated", ...hovered(...surfaces)].map((under) => `--${s}-surface on ${under}`),
    TEXT,
  ]),
  // The navy mark (progress bars, timeline dots and rails, step indicators) is non-text:
  // 3:1 on every surface, plain or hovered (design-system#49).
  [["light", "dark"], "--navy-mark", [...surfaces, "--bg-elevated", ...hovered(...surfaces, "--bg-elevated")], UI],
  // Environment marking (§9.8): chip text on the amber. The strip has a stripe of each
  // colour, so one of them must reach 3:1 on whatever it crosses: the amber on the navy
  // sidebar and on dark bars, the navy on light bars, where the amber alone is under 2:1.
  [["light", "dark"], "--env-on-mark", ["--env-mark"], TEXT],
  [["light", "dark"], "--env-mark", ["--bg-sidebar"], UI],
  [["dark"], "--env-mark", [...surfaces], UI],
  [["light"], "--env-on-mark", [...surfaces], UI],
];

// A filled control's boundary (WCAG 1.4.11): its border where it has one, else its fill,
// must reach 3:1 against every surface it sits on. Each entry: [modes, fill, border, surfaces].
const BOUNDARIES = [
  // The secondary button and the switch's on track on any surface; a selected segmented
  // item, plain and hovered, on its group's --bg-input.
  [["light", "dark"], "--bg-secondary", "--border-secondary", [...surfaces, "--bg-elevated", "--bg-input"]],
  [["light", "dark"], "--bg-secondary-hover", "--border-secondary", ["--bg-input"]],
  // The outline button hovered: its fill is --bg-secondary, its border stays --text-brand.
  [["light", "dark"], "--bg-secondary", "--text-brand", [...surfaces, "--bg-elevated"]],
  // The red fills, at rest and hovered.
  ...["--accent", "--accent-hover"].map((fill) => [["light", "dark"], fill, "--border-accent", [...surfaces, "--bg-elevated"]]),
  ...["--danger", "--danger-hover"].map((fill) => [["light", "dark"], fill, "--border-danger", [...surfaces, "--bg-elevated"]]),
];

const failures = [];
let checked = 0;
for (const [modes, fg, bgs, min] of RULES) {
  for (const mode of modes) {
    const theme = mode === "light" ? light : dark;
    for (const bg of bgs) {
      const r = pair(theme, fg, bg);
      checked++;
      if (r < min) failures.push(`${mode}: ${fg} on ${bg} is ${r.toFixed(2)}:1, needs ${min}:1`);
    }
  }
}

for (const [modes, fill, border, bgs] of BOUNDARIES) {
  for (const mode of modes) {
    const theme = mode === "light" ? light : dark;
    for (const bg of bgs) {
      const under = surface(theme, bg);
      const fillColour = parse(resolve(fill, theme));
      const edge = theme[border] === undefined || resolve(border, theme) === "transparent" ? fillColour : over(parse(resolve(border, theme)), fillColour);
      const r = Math.max(ratio(fillColour, under), ratio(edge, under));
      checked++;
      if (r < UI) failures.push(`${mode}: ${fill} fill (border ${border}) on ${bg} is ${r.toFixed(2)}:1, needs ${UI}:1`);
    }
  }
}

// The guide's table: rows with two hex codes and a printed ratio.
const guide = readFileSync(join(root, "BRANDING.md"), "utf8");
const section = guide.split(/^### Verified contrast pairings$/m)[1]?.split(/^#{2,3} /m)[0];
if (!section) failures.push('BRANDING.md: no "### Verified contrast pairings" section');
let rows = 0;
for (const line of (section ?? "").split("\n")) {
  const cells = line.split("|").slice(1, -1);
  const hexes = cells.slice(0, 2).map((c) => c.match(/#[0-9A-Fa-f]{6}/)?.[0]);
  const printed = cells[2]?.match(/([\d.]+):1/)?.[1];
  if (!hexes[0] || !hexes[1] || !printed) continue;
  rows++;
  const actual = ratio(parse(hexes[0]), parse(hexes[1])).toFixed(1);
  if (actual !== Number(printed).toFixed(1)) failures.push(`BRANDING.md table: ${hexes[0]} on ${hexes[1]} printed ${printed}:1, actual ${actual}:1`);
}
if (section && rows === 0) failures.push("BRANDING.md: the contrast table has no rows with two hex codes and a ratio");

if (failures.length > 0) {
  console.error(`check-contrast: ${failures.length} failure(s)\n  ${failures.join("\n  ")}`);
  process.exit(1);
}
console.log(`check-contrast: ${checked} token pairings pass; ${rows} rows of the guide's table match`);

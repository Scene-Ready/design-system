// The §9.2 component classes, as an app on Tailwind v4 gets them: a fixture imports
// tailwindcss and tailwind.css, uses a class, and we read the CSS Tailwind emits.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { compile, optimize } from "@tailwindcss/node";
import { describe, expect, it } from "vitest";

const root = fileURLToPath(new URL("..", import.meta.url));
const FIXTURE = `@import "tailwindcss";\n@import "./tailwind.css";\n`;

async function build(candidates) {
  const compiler = await compile(FIXTURE, { base: root, onDependency() {} });
  return optimize(compiler.build(candidates), { minify: false }).code;
}

// A flat list of style rules: { selector, media (enclosing at-rule preludes), decls }.
function rules(css) {
  const out = [];
  const src = css.replace(/\/\*[\s\S]*?\*\//g, "");
  let i = 0;
  function block(media) {
    while (i < src.length) {
      const open = src.indexOf("{", i);
      const close = src.indexOf("}", i);
      if (close !== -1 && (open === -1 || close < open)) {
        i = close + 1;
        return;
      }
      if (open === -1) return;
      const prelude = src.slice(i, open).trim();
      i = open + 1;
      if (prelude.startsWith("@")) {
        block([...media, prelude]);
      } else {
        const end = src.indexOf("}", i);
        const body = src.slice(i, end);
        // Leaf rules only; lightningcss leaves no nesting.
        const decls = body
          .split(";")
          .map((d) => d.trim())
          .filter(Boolean)
          .map((d) => {
            const at = d.indexOf(":");
            // lightningcss writes the transparent keyword as #0000.
            const value = d.slice(at + 1).trim().replace(/#0000\b/g, "transparent");
            return { prop: d.slice(0, at).trim(), value };
          });
        out.push({ selector: prelude, media, decls });
        i = end + 1;
      }
    }
  }
  block([]);
  return out;
}

const tokens = new Set(
  [...readFileSync(join(root, "tokens.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/(--[\w-]+)\s*:/g)].map(
    (m) => m[1],
  ),
);

const BUTTONS = ["btn-primary", "btn-secondary", "btn-outline", "btn-ghost", "btn-danger", "btn-danger-confirm"];
const SIZES = ["btn-sm", "btn-md", "btn-lg"];
const FIELDS = ["field-label", "field-input", "field-sm", "field-lg", "field-file", "field-error", "field-help", "field-choice", "field-check"];
const MODALS = ["modal-backdrop", "modal-panel", "modal-sm", "modal-md", "modal-lg", "modal-header", "modal-footer"];
const CARDS = ["card", "card-interactive", "card-header", "card-footer"];
const SEGMENTED = ["segmented", "segmented-grid", "segmented-item"];
const COUNTS = ["count", "count-info", "count-warning", "count-danger"];
const TONES = ["success", "warning", "danger", "info"];
const STATUSES = ["brand", "neutral", ...TONES].map((t) => `status-${t}`);
const STATUS_SIZE = ["status-lg"];
const NOTICES = [...["neutral", ...TONES].map((t) => `banner-${t}`), "toast-region", ...TONES.map((t) => `toast-${t}`)];
const LOADING = ["spinner", "skeleton"];
const ENV = ["env-strip", "env-chip"];
const ALL = [...BUTTONS, ...SIZES, ...FIELDS, ...MODALS, ...CARDS, ...SEGMENTED, "switch", ...COUNTS, ...STATUSES, ...STATUS_SIZE, ...NOTICES, ...LOADING, "on-navy", ...ENV];
const INTERACTIVE = [...BUTTONS, "field-input", "field-file"];
const inHover = (r) => r.media.some((m) => m.includes("hover: hover"));
// Rules outside any @media but the hover query, so states can be read whatever the device.
const plain = (r) => !r.media.some((m) => m.startsWith("@media") && !m.includes("hover: hover"));

// Stroke widths are literals, as §9.5 writes them: 1px borders, 2px outlines and their
// offset, the 3px error and 4px focus glows. 44px is the touch target. Everything else
// that has a size reads a token.
const STROKE = /^(border(-\w+)*|outline(-\w+)*|box-shadow)$/;
const allowedPx = (prop, px) =>
  (STROKE.test(prop) && ["1px", "2px", "3px", "4px"].includes(px)) ||
  (["min-height", "min-width"].includes(prop) && px === "44px");

// Rules for the class itself (.card, .card:hover), not for a longer name (.card-header).
const own = (all, cls) =>
  all.filter((r) => r.selector.split(",").some((s) => new RegExp(`^\\.${cls}(?![\\w-])`).test(s.trim())));

describe("component classes", () => {
  it.each(ALL)("%s compiles to token values only", async (cls) => {
    const mine = own(rules(await build([cls])), cls);
    expect(mine.length, `${cls} emits no CSS`).toBeGreaterThan(0);
    for (const { decls } of mine) {
      for (const { prop, value } of decls) {
        expect(value, `${cls} ${prop}`).not.toMatch(/#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(/i);
        for (const [px] of value.matchAll(/(?<![\w-])\d*\.?\d+px\b/g)) {
          expect(allowedPx(prop, px), `${cls} ${prop}: ${value}`).toBe(true);
        }
        for (const [, name] of value.matchAll(/var\((--[\w-]+)/g)) {
          expect(tokens.has(name), `${cls} ${prop} reads ${name}, not in tokens.css`).toBe(true);
        }
      }
    }
  });

  it.each(INTERACTIVE)("%s has the §9.5 focus ring, a disabled state and reduced motion", async (cls) => {
    const mine = own(rules(await build([cls])), cls);
    const decl = (pred, prop) =>
      mine.filter(pred).flatMap((r) => r.decls).find((d) => d.prop === prop)?.value;

    const focus = (r) => r.selector.includes(":focus-visible");
    expect(decl(focus, "outline")).toBe("2px solid var(--focus-ring)");
    expect(decl(focus, "outline-offset")).toBe("2px");
    expect(decl(focus, "box-shadow")).toBe("0 0 0 4px var(--focus-ring-shadow)");

    const disabled = (r) => r.selector.includes(":disabled");
    expect(decl(disabled, "background-color")).toMatch(/^var\(--bg(-input)?-disabled\)$/);
    expect(decl(disabled, "color")).toBe("var(--text-disabled)");

    const reduced = (r) => r.media.some((m) => m.includes("prefers-reduced-motion: reduce"));
    expect(decl(reduced, "transition-duration")).toBe("0s");
  });

  // §6: a smaller control extends its hit area to 44px on touch screens, not its visible size.
  it.each(BUTTONS)("%s has a 44px hit area on touch screens, at its §9.2 size", async (cls) => {
    const coarse = own(rules(await build([cls])), cls).filter((r) => r.media.some((m) => m.includes("pointer: coarse")));
    const after = coarse.filter((r) => /:?:after$/.test(r.selector)).flatMap((r) => r.decls);
    expect(after).toContainEqual({ prop: "min-height", value: "44px" });
    expect(after).toContainEqual({ prop: "min-width", value: "44px" });
    const box = coarse.filter((r) => !r.selector.includes(":after")).flatMap((r) => r.decls);
    expect(box.map((d) => d.prop)).not.toContain("min-height");
  });

  it("keeps the error border on a focused invalid input", async () => {
    const both = own(rules(await build(["field-input"])), "field-input").filter(
      (r) => r.selector.includes("[aria-invalid") && r.selector.includes(":focus-visible"),
    );
    const shadow = both.flatMap((r) => r.decls).find((d) => d.prop === "box-shadow")?.value;
    expect(shadow).toContain("inset 0 0 0 1px var(--danger-mark)");
    expect(shadow).toContain("var(--focus-ring-shadow)");
  });

  it("stops clicks on a disabled link styled as a button", async () => {
    const decls = own(rules(await build(["btn-primary"])), "btn-primary")
      .filter((r) => r.selector.includes("[aria-disabled"))
      .flatMap((r) => r.decls);
    expect(decls).toContainEqual({ prop: "pointer-events", value: "none" });
  });

  it("sizes button icons below any utility on the icon, so a close X can be 20px", async () => {
    const css = await build(["btn-ghost", "size-5"]);
    const icon = rules(css).find((r) => r.selector.endsWith("> svg") && r.selector.includes("btn-ghost"));
    // :where() drops the class from the specificity, leaving the svg's own class to win.
    expect(icon.selector).toMatch(/^:where\(\.btn-ghost\)\s*>\s*svg$/);
  });

  it("leaves a modal-panel <dialog> in the viewport", async () => {
    // The UA's dialog:modal is position: fixed; overriding it lets the dialog scroll away.
    const decls = own(rules(await build(["modal-panel"])), "modal-panel").flatMap((r) => r.decls);
    expect(decls.map((d) => d.prop)).not.toContain("position");
  });

  it("centres a modal-panel <dialog>, whose UA margin: auto preflight removes", async () => {
    const decls = own(rules(await build(["modal-panel"])), "modal-panel").flatMap((r) => r.decls);
    expect(decls).toContainEqual({ prop: "margin", value: "auto" });
  });

  // file:btn-outline loses its hover and disabled rules (a pseudo-element can't take
  // :not() or :disabled) and emits a bare :where() > svg; field-file is the supported way.
  it("draws a file input's picker as btn-outline, with its states read from the input", async () => {
    const all = rules(await build(["field-file"]));
    const button = (state) =>
      Object.fromEntries(
        own(all, "field-file")
          .filter(plain)
          .filter((r) => r.selector === `.field-file${state}::file-selector-button`)
          .flatMap((r) => r.decls)
          .map((d) => [d.prop, d.value]),
      );
    expect(button("")).toMatchObject({
      height: "var(--control-md)",
      border: "1px solid var(--text-brand)",
      color: "var(--text-brand)",
      "background-color": "transparent",
    });
    expect(button(":enabled:hover")).toMatchObject({
      "background-color": "var(--bg-secondary)",
      color: "var(--text-inverse)",
    });
    expect(button(":disabled")).toMatchObject({
      "background-color": "var(--bg-disabled)",
      color: "var(--text-disabled)",
    });
    expect(all.filter((r) => r.selector.includes(":where()"))).toEqual([]);
  });

  it("gives each button variant its §9.2 colors", async () => {
    const all = rules(await build(BUTTONS));
    const value = (cls, prop, pseudo = "") =>
      all
        .filter((r) => r.selector.startsWith(`.${cls}${pseudo}`) && (pseudo || !r.selector.includes(":")))
        .flatMap((r) => r.decls)
        .find((d) => d.prop === prop)?.value;
    expect(value("btn-primary", "background-color")).toBe("var(--accent)");
    expect(value("btn-primary", "color")).toBe("var(--text-inverse)");
    expect(value("btn-primary", "background-color", ":hover")).toBe("var(--accent-hover)");
    expect(value("btn-secondary", "background-color")).toBe("var(--bg-secondary)");
    expect(value("btn-secondary", "background-color", ":hover")).toBe("var(--bg-secondary-hover)");
    // Its border is its boundary on a dark --bg-elevated, where the fill matches the surface (#45).
    expect(value("btn-secondary", "border-color")).toBe("var(--border-secondary)");
    expect(value("btn-outline", "border-color")).toBe("var(--text-brand)");
    expect(value("btn-outline", "color")).toBe("var(--text-brand)");
    expect(value("btn-outline", "color", ":hover")).toBe("var(--text-inverse)");
    expect(value("btn-ghost", "color")).toBe("var(--text-brand)");
    expect(value("btn-ghost", "background-color", ":hover")).toBe("var(--bg-hover)");
    // Its border shows it on a dark --bg-elevated, where the hover fill matches the surface.
    expect(value("btn-outline", "border-color", ":hover")).toBeUndefined();
    // ADR 0003: outlined until the last step, so it can't be mistaken for the red primary.
    expect(value("btn-danger", "background-color")).toBe("transparent");
    expect(value("btn-danger", "border-color")).toBe("var(--danger-mark)");
    expect(value("btn-danger", "color")).toBe("var(--danger-fg)");
    expect(value("btn-danger", "background-color", ":hover")).toBe("var(--danger-surface)");
    expect(value("btn-danger-confirm", "background-color")).toBe("var(--danger)");
    expect(value("btn-danger-confirm", "background-color", ":hover")).toBe("var(--danger-hover)");
    // Dark-mode boundaries: the red fills are under 3:1 on dark cards and elevated surfaces.
    expect(value("btn-primary", "border-color")).toBe("var(--border-accent)");
    expect(value("btn-danger-confirm", "border-color")).toBe("var(--border-danger)");
  });

  it("keeps every hover style behind @media (hover: hover), so none sticks after a tap", async () => {
    const hovers = rules(await build(ALL)).filter((r) => /:hover/.test(r.selector));
    expect(hovers.length).toBeGreaterThan(8);
    expect(hovers.filter((r) => !inHover(r)).map((r) => r.selector)).toEqual([]);
  });

  it.each([...BUTTONS, "segmented-item", "switch", "card-interactive"])("%s has a pressed state", async (cls) => {
    const pressed = own(rules(await build([cls])), cls).filter((r) => r.selector.includes(":active") && r.media.every((m) => m.startsWith("@layer")));
    expect(pressed.flatMap((r) => r.decls).length).toBeGreaterThan(0);
  });

  it("shows a spinner on an aria-busy button, keeping its label and swallowing clicks", async () => {
    const all = rules(await build(["btn-primary"]));
    const busy = (r) => r.selector.includes('[aria-busy="true"]') && !r.selector.includes(":not(");
    const at = (pred) => all.filter((r) => busy(r) && pred(r)).flatMap((r) => r.decls);
    expect(at((r) => r.selector.endsWith("]"))).toContainEqual({ prop: "pointer-events", value: "none" });
    expect(at((r) => r.selector.endsWith("]")).map((d) => d.prop)).not.toContain("color");
    const ring = at((r) => r.selector.endsWith(":before"));
    expect(ring.find((d) => d.prop === "animation")?.value).toContain("sr-spin");
    expect(ring).toContainEqual({ prop: "content", value: '""' });
    // The icon gives up its place to the spinner, so a button with one keeps its width.
    expect(at((r) => r.selector.endsWith("> svg"))).toContainEqual({ prop: "display", value: "none" });
  });

  it("draws the switch, checkbox and selected segment in system colours under forced colours", async () => {
    for (const cls of ["switch", "field-check", "segmented-item"]) {
      const forced = own(rules(await build([cls])), cls).filter((r) => r.media.some((m) => m.includes("forced-colors: active")));
      const decls = forced.flatMap((r) => r.decls);
      expect(decls, cls).toContainEqual({ prop: "forced-color-adjust", value: "none" });
      expect(decls.filter((d) => d.prop === "background-color").map((d) => d.value.toLowerCase().replace(/ ?!important/, "")), cls).toContain("highlight");
    }
  });

  it("keeps the selected fill under forced colours when hovered or pressed", async () => {
    // The hover fills are more specific, and a tinted one is 3.5:1 under HighlightText.
    for (const cls of ["switch", "segmented-item"]) {
      const fills = own(rules(await build([cls])), cls)
        .filter((r) => r.media.some((m) => m.includes("forced-colors: active")) && !r.selector.includes(":before"))
        .flatMap((r) => r.decls)
        .filter((d) => d.prop === "background-color");
      expect(fills.length, cls).toBeGreaterThan(0);
      for (const { value } of fills) expect(value, cls).toContain("!important");
    }
  });

  // Navy chrome is dark in both themes, so its controls must look as they do in the dark one.
  it("gives controls on navy chrome exactly their dark-theme colours", async () => {
    const css = readFileSync(join(root, "tokens.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
    const read = (selector) =>
      Object.fromEntries([...css.slice(css.indexOf(`${selector} {`)).match(/\{([^}]*)\}/)[1].matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]));
    const [base, dark] = [read(":root"), read("[data-theme='dark']")];
    const value = (v) => { const ref = v.match(/^var\((--[\w-]+)\)$/); return ref ? value(base[ref[1]]) : v; };
    const controls = rules(await build(["on-navy"])).filter((r) => r.selector.includes(".btn-ghost"));
    expect(controls).toHaveLength(1);
    expect(controls[0].decls.map((d) => d.prop)).toContain("--text-brand");
    for (const { prop, value: v } of controls[0].decls) expect(value(v), prop).toBe(value(dark[prop]));
    for (const cls of BUTTONS) expect(controls[0].selector).toContain(`.${cls}`);
  });

  it("gives the usual focus ring back to what sits on a light surface inside navy chrome", async () => {
    const reset = rules(await build(["on-navy"])).filter((r) => r.selector.includes(".bg-elevated") && !r.selector.includes(".btn-ghost"));
    expect(reset.flatMap((r) => r.decls)).toContainEqual({ prop: "--focus-ring", value: "var(--focus-ring-on-surface)" });
    // Its children only: the surface's own ring is drawn on the navy around it.
    for (const r of reset) expect(r.selector).toMatch(/> :where\(:not\(\.on-navy\)\)$/);
  });

  it.each(["modal-footer", "card-footer"])("wraps %s buttons, and never pushes one off the start edge", async (cls) => {
    const decls = own(rules(await build([cls])), cls).flatMap((r) => r.decls);
    expect(decls).toContainEqual({ prop: "flex-wrap", value: "wrap" });
    expect(decls).toContainEqual({ prop: "justify-content", value: "safe flex-end" });
  });

  it("moves phone toasts to the top while a modal is open, off its actions", async () => {
    const moved = rules(await build(["toast-region"])).filter((r) => r.selector.includes(":has(dialog:modal, .modal-backdrop)"));
    expect(moved).toHaveLength(1);
    expect(moved[0].decls.find((d) => d.prop === "inset")?.value).toMatch(/^calc\(var\(--topbar-height\)/);
  });

  it("gives navy chrome its own focus ring", async () => {
    const decls = own(rules(await build(["on-navy"])), "on-navy").flatMap((r) => r.decls);
    expect(decls).toContainEqual({ prop: "--focus-ring", value: "var(--focus-ring-on-navy)" });
  });

  it("keeps a long modal's header and footer in view", async () => {
    const all = rules(await build(["modal-header", "modal-footer"]));
    for (const [cls, side] of [["modal-header", "top"], ["modal-footer", "bottom"]]) {
      const decls = own(all, cls).flatMap((r) => r.decls);
      expect(decls, cls).toContainEqual({ prop: "position", value: "sticky" });
      expect(decls.map((d) => d.prop), cls).toContain(side);
      expect(decls, cls).toContainEqual({ prop: "background-color", value: "var(--bg-elevated)" });
    }
  });

  // §7: the badge the guide used to leave as prose.
  it.each(STATUSES)("draws %s from its own tone, with a dot", async (cls) => {
    const tone = cls.replace("status-", "");
    const mine = own(rules(await build([cls])), cls).filter(plain);
    const decls = mine.filter((r) => r.selector === `.${cls}`).flatMap((r) => r.decls);
    const dot = mine.filter((r) => r.selector === `.${cls}:before`).flatMap((r) => r.decls);
    expect(decls).toContainEqual({ prop: "background-color", value: `var(--${tone}-surface)` });
    expect(decls).toContainEqual({ prop: "color", value: tone === "brand" ? "var(--text-brand)" : `var(--${tone}-fg)` });
    expect(dot).toContainEqual({ prop: "background-color", value: `var(--${tone}-mark)` });
    // ON SCENE differs from OUT OF SERVICE by shape: their dark marks are 1.2:1 apart.
    expect(dot.some((d) => d.prop === "clip-path")).toBe(tone === "brand");
  });

  it("gives names shared by several properties the token for each property", async () => {
    const all = rules(await build(["border-input", "border-secondary", "bg-secondary", "bg-brand", "bg-accent", "text-disabled", "text-accent", "text-accent-elevated", "text-secondary"]));
    const value = (cls) => all.find((r) => r.selector.split(",").some((x) => x.trim() === `.${cls}`))?.decls[0].value;
    expect(value("border-input")).toBe("var(--border-input)");
    expect(value("border-secondary")).toBe("var(--border-secondary)");
    expect(value("bg-secondary")).toBe("var(--bg-secondary)");
    expect(value("bg-brand")).toBe("var(--navy-mark)");
    expect(value("bg-accent")).toBe("var(--accent)");
    expect(value("text-disabled")).toBe("var(--text-disabled)");
    expect(value("text-accent")).toBe("var(--text-accent)");
    expect(value("text-accent-elevated")).toBe("var(--text-accent-elevated)");
    expect(value("text-secondary")).toBe("var(--text-secondary)");
  });

  it("lets a size class and app utilities override a variant's defaults", async () => {
    const css = await build(["btn-primary", "btn-sm", "w-full", "modal-panel", "modal-lg"]);
    const at = (cls) => css.indexOf(`.${cls} {`);
    // A variant alone is md; later rules win, so sizes and utilities must come after it.
    expect(own(rules(css), "btn-primary").flatMap((r) => r.decls)).toContainEqual({
      prop: "height",
      value: "var(--control-md)",
    });
    expect(at("btn-sm")).toBeGreaterThan(at("btn-primary"));
    expect(at("w-full")).toBeGreaterThan(at("btn-primary"));
    expect(at("modal-lg")).toBeGreaterThan(at("modal-panel"));
  });

  it("makes field-sm a 32px, 14px input that keeps 16px text on touch screens", async () => {
    const css = await build(["field-input", "field-sm"]);
    const mine = own(rules(css), "field-sm");
    const plain = mine.filter((r) => !r.media.some((m) => m.startsWith("@media"))).flatMap((r) => r.decls);
    expect(plain).toContainEqual({ prop: "height", value: "var(--control-sm)" });
    expect(plain).toContainEqual({ prop: "font-size", value: "var(--text-sm)" });
    // iOS zooms into an input whose text is under 16px when it takes the focus.
    const coarse = mine.filter((r) => r.media.some((m) => m.includes("pointer: coarse"))).flatMap((r) => r.decls);
    expect(coarse).toContainEqual({ prop: "font-size", value: "var(--text-base)" });
    expect(css.indexOf(".field-sm {")).toBeGreaterThan(css.indexOf(".field-input {"));
  });

  // The selected state comes from the item's ARIA or data-state, never a class the app toggles.
  const selectedIn = (selector) =>
    ["aria-pressed", "aria-checked", "data-state"].every((a) => selector.includes(`.segmented-item[${a}=`));

  it("draws a segmented item's selected state from its ARIA, with more than colour", async () => {
    const mine = own(rules(await build(["segmented-item"])), "segmented-item").filter(plain);
    const decls = (pred) => Object.fromEntries(mine.filter(pred).flatMap((r) => r.decls).map((d) => [d.prop, d.value]));
    const base = decls((r) => r.selector === ".segmented-item");
    const selected = decls((r) => selectedIn(r.selector) && !r.selector.includes(":"));
    expect(base).toMatchObject({ "background-color": "transparent", color: "var(--text-primary)", "font-weight": "500" });
    // WCAG 1.4.1: the fill, and a heavier weight, not a hue alone.
    expect(selected).toMatchObject({
      "background-color": "var(--bg-secondary)",
      "border-color": "var(--border-secondary)",
      color: "var(--text-inverse)",
      "font-weight": "600",
    });
    const hover = decls((r) => r.selector.includes(":hover") && !selectedIn(r.selector));
    expect(hover).toMatchObject({ "background-color": "var(--bg-hover)" });
  });

  it("gives a segmented item the §9.5 focus ring, disabled states and reduced motion", async () => {
    const mine = own(rules(await build(["segmented-item"])), "segmented-item");
    const decl = (pred, prop) => mine.filter(pred).flatMap((r) => r.decls).find((d) => d.prop === prop)?.value;
    const focus = (r) => r.selector.includes(":focus-visible");
    expect(decl(focus, "outline")).toBe("2px solid var(--focus-ring)");
    expect(decl(focus, "box-shadow")).toBe("0 0 0 4px var(--focus-ring-shadow)");
    // An unselected disabled item stays unfilled; a selected one takes the disabled fill.
    const disabled = (r) => r.selector.includes(":disabled") && !r.selector.includes(":not(") && !selectedIn(r.selector);
    expect(decl(disabled, "color")).toBe("var(--text-disabled)");
    const selectedDisabled = (r) => r.selector.includes(":disabled") && !r.selector.includes(":not(") && selectedIn(r.selector);
    expect(decl(selectedDisabled, "background-color")).toBe("var(--bg-disabled)");
    expect(decl(selectedDisabled, "color")).toBe("var(--text-disabled)");
    const reduced = (r) => r.media.some((m) => m.includes("prefers-reduced-motion: reduce"));
    expect(decl(reduced, "transition-duration")).toBe("0s");
    const after = mine.filter((r) => r.media.some((m) => m.includes("pointer: coarse")) && r.selector.endsWith("after"));
    expect(after.flatMap((r) => r.decls)).toContainEqual({ prop: "min-height", value: "44px" });
    expect(after.flatMap((r) => r.decls)).toContainEqual({ prop: "min-width", value: "44px" });
  });

  it("holds segmented items 40px high, like an md input, on the input surface", async () => {
    const all = rules(await build(["segmented", "segmented-item"]));
    const of = (cls) => Object.fromEntries(own(all, cls).filter((r) => r.selector === `.${cls}`).flatMap((r) => r.decls).map((d) => [d.prop, d.value]));
    // 32px items in 4px of padding; the 1px boundary is an inset shadow, so it adds no height.
    expect(of("segmented")).toMatchObject({
      padding: "var(--space-1)",
      "background-color": "var(--bg-input)",
      "box-shadow": "inset 0 0 0 1px var(--border-input)",
    });
    expect(of("segmented-item")).toMatchObject({ height: "var(--control-sm)" });
  });

  // design-system#49: a picker with many options lays the group out as a grid, columns
  // from the app's grid-cols-*, with no ! to beat the group's inline-flex.
  it("lays a segmented group out as a grid with segmented-grid, keeping the group's look", async () => {
    const css = await build(["segmented", "segmented-grid", "segmented-item", "grid-cols-3", "sm:grid-cols-4"]);
    const all = rules(css);
    const display = (cls) => own(all, cls).filter((r) => !r.media.length || r.media.every((m) => m.startsWith("@layer"))).flatMap((r) => r.decls).find((d) => d.prop === "display")?.value;
    expect(display("segmented")).toBe("inline-flex");
    expect(display("segmented-grid")).toBe("grid");
    // Same specificity, so the later rule wins: segmented-grid must come after segmented.
    const at = (cls) => css.search(new RegExp(`^\\s*\\.${cls}\\s*\\{`, "m"));
    expect(at("segmented-grid")).toBeGreaterThan(at("segmented"));
    // It changes the layout only: the group's surface, boundary, radius, padding and gap stay
    // segmented's, and the columns stay the app's grid-cols-*.
    const grid = own(all, "segmented-grid").flatMap((r) => r.decls).map((d) => d.prop);
    expect(grid).toEqual(["display"]);
    expect(at("grid-cols-3")).toBeGreaterThan(at("segmented-grid"));
    // Items keep their selected, focus and disabled states: they're the same segmented-item.
    expect(own(all, "segmented-item").some((r) => r.selector.includes(":focus-visible"))).toBe(true);
    expect(own(all, "segmented-item").some((r) => r.selector.includes("[aria-pressed='true']") || r.selector.includes('[aria-pressed="true"]'))).toBe(true);
  });

  it("grows grid items to 44px on touch instead of overlapping their hit areas", async () => {
    const coarse = rules(await build(["segmented-item"])).filter(
      (r) => r.media.some((m) => m.includes("any-pointer: coarse")) && r.selector.startsWith(":where(.segmented-grid)"),
    );
    expect(coarse.filter((r) => !r.selector.endsWith("after")).flatMap((r) => r.decls)).toContainEqual({ prop: "min-height", value: "44px" });
    expect(coarse.filter((r) => r.selector.endsWith("after")).flatMap((r) => r.decls)).toContainEqual({ prop: "content", value: "none" });
  });

  describe("switch", () => {
    // Both on selectors, and each starting a selector, not inside the off hover's :not().
    const isOn = (selector) =>
      [/(^|,\s*)\.switch\[aria-checked=.true.\]/, /(^|,\s*)\.switch:checked/].every((re) => re.test(selector));
    async function states() {
      const mine = own(rules(await build(["switch"])), "switch").filter(plain);
      return (pred) => Object.fromEntries(mine.filter(pred).flatMap((r) => r.decls).map((d) => [d.prop, d.value]));
    }

    it("is a 40×24 track with a 16px thumb, off at the start and on at the end", async () => {
      const at = await states();
      const plain = (r) => !/[:[]/.test(r.selector);
      expect(at((r) => plain(r) && r.selector === ".switch")).toMatchObject({
        width: "calc(2 * var(--switch-thumb) + 2 * var(--space-1))",
        height: "calc(var(--switch-thumb) + 2 * var(--space-1))",
        padding: "var(--space-1)",
        "background-color": "var(--bg-input)",
        "box-shadow": "inset 0 0 0 1px var(--neutral-mark)",
      });
      // display: block, so the thumb keeps its size where an <input> isn't a flex container.
      expect(at((r) => r.selector === ".switch:before")).toMatchObject({
        display: "block",
        width: "var(--switch-thumb)",
        height: "var(--switch-thumb)",
        "background-color": "var(--neutral-mark)",
      });
      // On differs by the thumb's position, not colour alone.
      const on = at((r) => isOn(r.selector) && !r.selector.includes(":before") && !/:(hover|disabled|focus)/.test(r.selector));
      expect(on).toMatchObject({ "background-color": "var(--bg-secondary)", "box-shadow": "inset 0 0 0 1px var(--border-secondary)" });
      const thumbOn = at((r) => isOn(r.selector) && r.selector.includes(":before") && !/:(disabled|dir)/.test(r.selector));
      expect(thumbOn).toMatchObject({ "background-color": "var(--text-inverse)", transform: "translateX(var(--switch-thumb))" });
      // "At the end" is the left in right-to-left text.
      for (const on of ['.switch[aria-checked="true"]', ".switch:checked"]) {
        expect(at((r) => r.selector.split(",").some((s) => s.trim() === `${on}:dir(rtl):before`)), on).toMatchObject({
          transform: "translateX(calc(-1 * var(--switch-thumb)))",
        });
      }
    });

    it("keeps its track boundary under the focus glow, and has hover and disabled states", async () => {
      const at = await states();
      const focus = (r) => r.selector.includes(":focus-visible");
      expect(at((r) => focus(r) && !isOn(r.selector))).toMatchObject({
        outline: "2px solid var(--focus-ring)",
        "outline-offset": "2px",
        "box-shadow": "inset 0 0 0 1px var(--neutral-mark), 0 0 0 4px var(--focus-ring-shadow)",
      });
      expect(at((r) => focus(r) && isOn(r.selector))["box-shadow"]).toBe(
        "inset 0 0 0 1px var(--border-secondary), 0 0 0 4px var(--focus-ring-shadow)",
      );
      const hover = (r) => r.selector.includes(":hover");
      expect(at((r) => hover(r) && !isOn(r.selector))["background-color"]).toBe("var(--bg-hover)");
      expect(at((r) => hover(r) && isOn(r.selector))["background-color"]).toBe("var(--bg-secondary-hover)");
      const disabled = (r) => r.selector.includes(":disabled") && !r.selector.includes(":not(");
      expect(at((r) => disabled(r) && !r.selector.includes(":before"))).toMatchObject({
        "background-color": "var(--bg-disabled)",
        "box-shadow": "none",
        cursor: "default",
      });
      expect(at((r) => disabled(r) && r.selector.includes(":before"))["background-color"]).toBe("var(--text-disabled)");
    });

    it("stops the thumb sliding under reduced motion, and has a 44px hit area on touch", async () => {
      const mine = own(rules(await build(["switch"])), "switch");
      const reduced = mine.filter((r) => r.media.some((m) => m.includes("prefers-reduced-motion: reduce")));
      expect(reduced.filter((r) => r.selector.endsWith(":before")).flatMap((r) => r.decls)).toContainEqual({
        prop: "transition-duration",
        value: "0s",
      });
      const after = mine.filter((r) => r.media.some((m) => m.includes("pointer: coarse")) && r.selector.endsWith(":after"));
      expect(after.flatMap((r) => r.decls)).toContainEqual({ prop: "min-height", value: "44px" });
    });
  });

  it("makes a count a pill at least as wide as it is tall, so one digit stays round", async () => {
    const decls = Object.fromEntries(own(rules(await build(["count"])), "count").flatMap((r) => r.decls).map((d) => [d.prop, d.value]));
    expect(decls).toMatchObject({
      "min-width": "var(--space-5)",
      height: "var(--space-5)",
      "border-radius": "var(--radius-full)",
      "font-size": "var(--text-xs)",
      "font-weight": "600",
      "font-variant-numeric": "tabular-nums",
    });
  });

  // Tints are the §7 badge pairings; danger alone is solid, so an alert count is seen at a
  // glance. Warning can't be solid: white on --warning is 3.2:1. No success count: a count
  // asks for attention, which success doesn't.
  it.each([
    ["count", "var(--neutral-surface)", "var(--neutral-fg)"],
    ["count-info", "var(--info-surface)", "var(--info-fg)"],
    ["count-warning", "var(--warning-surface)", "var(--warning-fg)"],
    ["count-danger", "var(--danger)", "var(--text-inverse)"],
  ])("gives %s its tone", async (cls, background, color) => {
    const decls = Object.fromEntries(own(rules(await build([cls])), cls).flatMap((r) => r.decls).map((d) => [d.prop, d.value]));
    expect(decls).toMatchObject({ "background-color": background, color });
  });

  // §5.4: --text-secondary is 4.1:1 on a dark --bg-elevated, so secondary text there
  // reads --text-secondary-elevated.
  it("gives a field's secondary text the elevated alias inside a modal-panel", async () => {
    const all = rules(await build(["field-label", "field-file"]));
    for (const cls of ["field-label", "field-file"]) {
      const inModal = all
        .filter((r) => r.selector.split(",").some((s) => s.trim() === `:where(.modal-panel) .${cls}`))
        .flatMap((r) => r.decls);
      expect(inModal, cls).toContainEqual({ prop: "color", value: "var(--text-secondary-elevated)" });
    }
  });

  it("exposes text-secondary-elevated as a utility", async () => {
    const decls = own(rules(await build(["text-secondary-elevated"])), "text-secondary-elevated").flatMap((r) => r.decls);
    expect(decls).toContainEqual({ prop: "color", value: "var(--text-secondary-elevated)" });
  });

  // BRANDING §9.3 Layering: page dropdowns under the header, the header under overlays.
  it("exposes the z-index scale as utilities, in layering order", async () => {
    const LAYERS = ["dropdown", "header", "overlay", "modal", "toast"];
    const all = rules(await build(LAYERS.map((layer) => `z-${layer}`)));
    for (const layer of LAYERS) {
      const decls = own(all, `z-${layer}`).flatMap((r) => r.decls);
      expect(decls, layer).toContainEqual({ prop: "z-index", value: `var(--z-${layer})` });
    }
    const css = readFileSync(join(root, "tokens.css"), "utf8");
    const values = LAYERS.map((layer) => Number(css.match(new RegExp(`--z-${layer}\\s*:\\s*(\\d+)`))?.[1]));
    expect(values.every((v, i) => Number.isInteger(v) && (i === 0 || v > values[i - 1])), String(values)).toBe(true);
  });

  it("puts a modal-backdrop on the --z-modal layer", async () => {
    const decls = own(rules(await build(["modal-backdrop"])), "modal-backdrop").flatMap((r) => r.decls);
    expect(decls).toContainEqual({ prop: "z-index", value: "var(--z-modal)" });
  });

  it("enters a modal with fade and scale, and not under reduced motion", async () => {
    const mine = own(rules(await build(["modal-panel"])), "modal-panel");
    const plain = mine.filter((r) => !r.media.some((m) => m.startsWith("@media"))).flatMap((r) => r.decls);
    const animation = plain.find((d) => d.prop === "animation")?.value;
    expect(animation).toContain("var(--duration-normal)");
    expect(animation).toContain("var(--ease-out)");
    const reduced = mine.filter((r) => r.media.some((m) => m.includes("prefers-reduced-motion: reduce")));
    expect(reduced.flatMap((r) => r.decls)).toContainEqual({ prop: "animation", value: "none" });
  });
});

describe("check-tailwind", () => {
  it("fails when tailwind.css reads a token tokens.css doesn't define", () => {
    const dir = mkdtempSync(join(tmpdir(), "check-tailwind-"));
    const bad = join(dir, "tailwind.css");
    writeFileSync(bad, "@utility btn-x { color: var(--text-nonexistent); }\n");
    const run = () =>
      execFileSync("node", [join(root, "scripts/check-tailwind.mjs"), join(root, "tokens.css"), bad], {
        stdio: "pipe",
      });
    try {
      expect(run).toThrow(/--text-nonexistent/);
    } finally {
      rmSync(dir, { recursive: true });
    }
  });
});

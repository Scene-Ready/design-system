// The demo is where a person sees each component class, so a class it leaves out goes unseen.
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { CLASSES } from "../demo/pages.mjs";

// Bases that only exist to be @apply'd by their variants, and the backdrop for an overlay that
// isn't a <dialog>.
const NOT_SHOWN = ["btn", "status", "banner", "toast", "modal-backdrop"];

it("the demo shows every component class in tailwind.css", () => {
  const css = readFileSync(new URL("../tailwind.css", import.meta.url), "utf8");
  const defined = [...css.matchAll(/^@utility ([a-z-]+) \{/gm)].map((m) => m[1]);
  expect(defined.length).toBeGreaterThan(50);
  expect(defined.filter((name) => !NOT_SHOWN.includes(name) && !CLASSES.includes(name))).toEqual([]);
});

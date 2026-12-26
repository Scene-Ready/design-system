#!/usr/bin/env node
// Exports the PNG brandmarks email needs (BRANDING.md §16): the parent lockup,
// light and reversed, at 480×240, and the wrappers' header, the reversed lockup
// centered on solid Navy 700 with its tagline in Gray 300, at 576×192, which is
// 2× its 288px width. Email clients such as Gmail and Outlook's Word renderer
// don't show SVG images.
// Rerun after changing either brandmark SVG: `npm run export-pngs`.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { Resvg } from "@resvg/resvg-js";

const assets = join(dirname(fileURLToPath(import.meta.url)), "..", "assets");
const NAVY_700 = "#1B2A4A";
const GRAY_300 = "#D1D5DB";
// The tagline's fill in the reversed SVG, too faint at the size the header shows it.
const TAGLINE_FILL = "rgba(255,255,255,0.5)";

const EXPORTS = [
  { svg: "scene-ready-brandmark", png: "scene-ready-brandmark", width: 480 },
  { svg: "scene-ready-brandmark-reversed", png: "scene-ready-brandmark-reversed", width: 480 },
  {
    svg: "scene-ready-brandmark-reversed",
    png: "scene-ready-email-header",
    width: 576,
    background: NAVY_700,
    // The lockup sits high and to the right in its own box; this one centers it.
    viewBox: "-25 -27.5 480 160",
    tagline: GRAY_300,
  },
];

for (const { svg, png, width, background, viewBox, tagline } of EXPORTS) {
  let source = readFileSync(join(assets, `${svg}.svg`), "utf8");
  if (viewBox) {
    // The root's own width and height would letterbox the new box.
    source = source.replace(/<svg [^>]*>/, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">`);
  }
  if (tagline) {
    if (!source.includes(TAGLINE_FILL)) throw new Error(`no tagline fill found in ${svg}.svg`);
    source = source.replaceAll(TAGLINE_FILL, tagline);
  }
  const image = new Resvg(source, { fitTo: { mode: "width", value: width }, background }).render().asPng();
  writeFileSync(join(assets, `${png}.png`), image);
  console.log(`wrote assets/${png}.png`);
}

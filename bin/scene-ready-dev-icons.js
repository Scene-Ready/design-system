#!/usr/bin/env node
// Writes an app's non-prod icons (BRANDING.md §9.8) into <dir>/dev-icons/: its icon
// stamped with the environment ring, a favicon.ico, and a stamped copy of every
// product-icon-*.png in <dir>, at that PNG's size. Outside prod the app's Worker
// serves these at the usual icon URLs.
// Usage: scene-ready-dev-icons <dir> [--icon <svg>] [--shape square|disc]
// The icon is <dir>/product-icon.svg, or the parent favicon when the app has none.
// Rasterizing needs @resvg/resvg-js in the app's devDependencies.
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { icoFromPngs, iconShape, maskable, pngSize, stampDevIcon } from "./dev-icon.js";

const NAME = "scene-ready-dev-icons";
const USAGE = `Usage: ${NAME} <dir> [--icon <svg>] [--shape square|disc]`;
const ICO_SIZES = [16, 32, 48, 64];
const pkg = join(dirname(fileURLToPath(import.meta.url)), "..");

function fail(message, code = 1) {
  console.error(`${NAME}: ${message}`);
  process.exit(code);
}

const args = process.argv.slice(2);
let target;
let icon;
let shape;
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--icon") icon = args[++i];
  else if (args[i] === "--shape") shape = args[++i];
  else if (target === undefined && !args[i].startsWith("-")) target = args[i];
  else fail(USAGE, 2);
}
if (target === undefined || (args.includes("--icon") && !icon)) fail(USAGE, 2);
if (shape !== undefined && !["square", "disc"].includes(shape)) fail(USAGE, 2);

// The ring's colour and the maskable background come from tokens.css, the one source.
const tokens = readFileSync(join(pkg, "tokens.css"), "utf8");
const token = (name) => {
  const m = tokens.match(new RegExp(`${name}:\\s*(#[0-9A-Fa-f]{6})`));
  if (!m) fail(`no ${name} in ${join(pkg, "tokens.css")}`);
  return m[1];
};
const colour = token("--env-amber");
const navy = token("--navy-700");

let Resvg;
try {
  ({ Resvg } = await import("@resvg/resvg-js"));
} catch {
  fail("needs @resvg/resvg-js: add it to the app's devDependencies");
}
const render = (svg, size) => new Resvg(svg, { fitTo: { mode: "width", value: size } }).render().asPng();

const dir = resolve(target);
const source = icon ? resolve(icon) : [join(dir, "product-icon.svg"), join(pkg, "assets", "scene-ready-favicon.svg")].find(existsSync);
if (!existsSync(source)) fail(`no icon at ${source}`);
const original = readFileSync(source, "utf8");
let stamped;
try {
  stamped = stampDevIcon(original, { colour, shape: shape ?? iconShape(original) });
} catch (e) {
  fail(`${source}: ${e.message}`);
}

const out = join(dir, "dev-icons");
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const written = [];
const write = (name, data) => {
  writeFileSync(join(out, name), data);
  written.push(name);
};

write(basename(source), stamped);
write("favicon.ico", icoFromPngs(ICO_SIZES.map((s) => render(stamped, s))));
for (const name of readdirSync(dir).filter((f) => /^product-icon-.+\.png$/.test(f)).sort()) {
  const { width } = pngSize(readFileSync(join(dir, name)));
  write(name, render(name.includes("maskable") ? maskable(stamped, navy) : stamped, width));
}

console.log(`${NAME}: wrote ${written.join(", ")} to ${out}`);

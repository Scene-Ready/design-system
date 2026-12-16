#!/usr/bin/env node
// Renders Scene Ready infographics (BRANDING.md §15) to PNG.
//
// Usage: scene-ready-infographic <source.html> [--out <dir>] [--scale <n>] [--only <id>]...
//
// The source is an HTML file whose canvases are elements with class "ig" (see
// infographics/template.html). Each canvas is checked, then written to <out>/<id>.png,
// with its data-alt text in <out>/<id>.alt.txt. --out defaults to the source's folder;
// --scale (default 1) multiplies the pixel size: 1 for social uploads, 2 for the web.
//
// The page is served from a private origin: /ds/… is this package (tokens, fonts,
// infographics.css, assets), anything else is a file beside the source. Nothing is
// fetched from the network, so a canvas renders the same everywhere.
//
// A canvas fails, and nothing is written for it, when it has no id or data-alt, no size
// class, content outside its padding box, text under 24px, a font weight that isn't
// shipped, more than one highlight, or data without a source line.
//
// Needs Playwright with Chromium, from the consuming project or a global install:
//   npm i -D playwright && npx playwright install chromium
// or PLAYWRIGHT_CHROMIUM_PATH set to a Chromium binary already on the machine.
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { basename, dirname, extname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const PKG = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const ORIGIN = "http://infographic.local";
const USAGE = "Usage: scene-ready-infographic <source.html> [--out <dir>] [--scale <n>] [--only <id>]...";
const SIZES = ["square", "portrait", "story", "landscape", "og", "article"];
const MIN_TEXT_PX = 24;
const WORDS_WARN = 90;
const TYPES = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "text/javascript",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".json": "application/json",
};

function fail(message, code = 1) {
  console.error(`scene-ready-infographic: ${message}`);
  process.exit(code);
}

// ---------- Arguments ----------
const args = process.argv.slice(2);
let source;
let out;
let scale = 1;
const only = new Set();
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === "--out") out = args[++i];
  else if (a === "--scale") scale = Number(args[++i]);
  else if (a === "--only") only.add(args[++i]);
  else if (a === "-h" || a === "--help") {
    console.log(USAGE);
    process.exit(0);
  } else if (!a.startsWith("-") && source === undefined) source = a;
  else fail(`unknown argument ${a}\n${USAGE}`, 2);
}
if (!source) fail(USAGE, 2);
if (!(scale > 0 && scale <= 4)) fail("--scale must be a number from 1 to 4", 2);
source = resolve(source);
if (!existsSync(source)) fail(`no such file: ${source}`, 2);
const root = dirname(source);
out = resolve(out ?? root);

// ---------- Playwright ----------
function loadPlaywright() {
  for (const from of [join(process.cwd(), "package.json"), import.meta.url]) {
    try {
      return createRequire(from)("playwright");
    } catch {}
  }
  fail("Playwright isn't installed. Run: npm i -D playwright && npx playwright install chromium");
}
const { chromium } = loadPlaywright();

// ---------- Serve ----------
function fileFor(pathname) {
  const path = decodeURIComponent(pathname);
  const [base, rest] = path.startsWith("/ds/") ? [PKG, path.slice(4)] : [root, path.slice(1)];
  const file = resolve(base, rest);
  if (file !== base && !file.startsWith(base + sep)) return undefined;
  return existsSync(file) && statSync(file).isFile() ? file : undefined;
}

let browser;
try {
  // PLAYWRIGHT_CHROMIUM_PATH points at a Chromium already on the machine (a cloud
  // session's, or one installed for another Playwright version).
  browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH || undefined });
} catch (error) {
  fail(
    `Chromium didn't start: ${error.message.split("\n")[0]}\n` +
      "Run `npx playwright install chromium`, or set PLAYWRIGHT_CHROMIUM_PATH to a Chromium binary.",
  );
}
const missing = [];
let exitCode = 0;
try {
  const page = await browser.newPage({
    viewport: { width: 1400, height: 1000 },
    deviceScaleFactor: scale,
    colorScheme: "light",
  });
  await page.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.origin !== ORIGIN) {
      missing.push(`${url.href} (network requests are blocked; vendor the file beside the source)`);
      return route.abort();
    }
    const file = fileFor(url.pathname);
    if (!file) {
      missing.push(url.pathname);
      return route.fulfill({ status: 404, body: "" });
    }
    return route.fulfill({
      status: 200,
      body: readFileSync(file),
      contentType: TYPES[extname(file).toLowerCase()] ?? "application/octet-stream",
    });
  });
  await page.goto(`${ORIGIN}/${encodeURIComponent(basename(source))}`, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({ content: "body{margin:0;display:flex;flex-direction:column;gap:40px;align-items:flex-start}" });

  if (missing.length) fail(`couldn't load:\n  ${[...new Set(missing)].join("\n  ")}`);

  const reports = await page.evaluate(
    ({ SIZES, MIN_TEXT_PX, WORDS_WARN }) => {
      const loaded = [...document.fonts].filter((f) => f.status === "loaded");
      const familyOf = (cs) => cs.fontFamily.split(",")[0].trim().replace(/^['"]|['"]$/g, "");
      const HIGHLIGHTS = ".ig-accent, .ig-stat--highlight, .ig-bar--highlight, .ig-step--highlight, .ig-panel--highlight, .ig-pair--highlight";
      return [...document.querySelectorAll(".ig")].map((canvas, index) => {
        const errors = [];
        const warnings = [];
        const id = canvas.id;
        if (!/^[a-z0-9][a-z0-9-]*$/.test(id)) errors.push(`canvas ${index + 1} needs an id of lowercase letters, digits and hyphens (it names the PNG)`);
        const alt = (canvas.dataset.alt ?? "").trim();
        if (!alt) errors.push("needs data-alt: the alt text to post with the image");
        const size = SIZES.find((s) => canvas.classList.contains(`ig--${s}`));
        if (!size) errors.push(`needs a size class: ${SIZES.map((s) => `ig--${s}`).join(", ")}`);

        // Everything inside the padding box.
        const cs = getComputedStyle(canvas);
        const box = canvas.getBoundingClientRect();
        const inner = {
          left: box.left + parseFloat(cs.paddingLeft),
          right: box.right - parseFloat(cs.paddingRight),
          top: box.top + parseFloat(cs.paddingTop),
          bottom: box.bottom - parseFloat(cs.paddingBottom),
        };
        const outside = new Set();
        const tooSmall = new Set();
        const fonts = new Set();
        const walker = document.createTreeWalker(canvas, NodeFilter.SHOW_TEXT);
        const describe = (el) => {
          const text = (el.textContent ?? "").trim().replace(/\s+/g, " ");
          return `<${el.tagName.toLowerCase()}${el.className ? ` class="${el.className}"` : ""}>${text ? ` "${text.slice(0, 40)}"` : ""}`;
        };
        // Inside the padding box, and inside its own section (header, body, footer), so
        // a body that runs long can't slide under the footer.
        const spills = (r, b) => r.left < b.left - 1 || r.right > b.right + 1 || r.top < b.top - 1 || r.bottom > b.bottom + 1;
        for (const section of canvas.children) {
          const bounds = section.getBoundingClientRect();
          for (const el of [section, ...section.querySelectorAll("*")]) {
            const r = el.getBoundingClientRect();
            if (r.width === 0 && r.height === 0) continue;
            if (spills(r, inner) || (el !== section && spills(r, bounds))) {
              // Report the outermost element that spills, not each of its children.
              if (![...outside].some((o) => o.contains(el))) outside.add(el);
            }
          }
        }
        let words = 0;
        while (walker.nextNode()) {
          const node = walker.currentNode;
          if (!node.textContent.trim()) continue;
          words += node.textContent.trim().split(/\s+/).length;
          const el = node.parentElement;
          const ecs = getComputedStyle(el);
          if (parseFloat(ecs.fontSize) < MIN_TEXT_PX) tooSmall.add(el);
          fonts.add(`${familyOf(ecs)}|${ecs.fontWeight}|${ecs.fontStyle}`);
        }
        for (const el of canvas.querySelectorAll(".ig-steps > li")) {
          fonts.add(`${familyOf(getComputedStyle(el, "::before"))}|${getComputedStyle(el, "::before").fontWeight}|normal`);
        }
        for (const el of outside) errors.push(`doesn't fit: ${describe(el)} (shorten the copy or pick a taller size)`);
        for (const el of tooSmall) errors.push(`text under ${MIN_TEXT_PX}px: ${describe(el)}`);
        for (const f of fonts) {
          const [family, weight, style] = f.split("|");
          const ok = loaded.some((face) => face.family.replace(/^['"]|['"]$/g, "") === family && String(face.weight) === weight && face.style === style);
          if (!ok) errors.push(`font not loaded: ${family} ${weight}${style === "normal" ? "" : ` ${style}`} (link /ds/fonts/fonts.css; use only the weights BRANDING §5.1 ships)`);
        }
        const highlights = canvas.querySelectorAll(HIGHLIGHTS).length;
        if (highlights > 1) errors.push(`${highlights} highlights; a canvas has one red highlight at most`);
        const hasData = canvas.querySelector(".ig-bars, .ig-stat, .ig-pairs");
        const sourceLine = canvas.querySelector(".ig-source")?.textContent.trim();
        if (hasData && !sourceLine) errors.push("shows data but has no .ig-source line in its footer");
        if (!canvas.querySelector(".ig-footer .ig-mark")) errors.push("needs the footer with the icon mark (.ig-footer .ig-mark)");
        if (words > WORDS_WARN) warnings.push(`${words} words; a canvas reads best under ${WORDS_WARN}`);
        return { index, id, alt, size, errors, warnings, width: Math.round(box.width), height: Math.round(box.height) };
      });
    },
    { SIZES, MIN_TEXT_PX, WORDS_WARN },
  );

  if (reports.length === 0) fail('no canvases: give each one class="ig" and a size class');
  const ids = reports.map((r) => r.id);
  const dupes = ids.filter((id, i) => id && ids.indexOf(id) !== i);
  if (dupes.length) fail(`duplicate canvas ids: ${[...new Set(dupes)].join(", ")}`);
  for (const id of only) if (!ids.includes(id)) fail(`--only ${id}: no canvas has that id`, 2);

  mkdirSync(out, { recursive: true });
  const canvases = await page.$$(".ig");
  for (const r of reports) {
    if (only.size && !only.has(r.id)) continue;
    const name = r.id || `canvas ${r.index + 1}`;
    for (const w of r.warnings) console.warn(`  warn  ${name}: ${w}`);
    if (r.errors.length) {
      exitCode = 1;
      for (const e of r.errors) console.error(`  error ${name}: ${e}`);
      continue;
    }
    const png = join(out, `${r.id}.png`);
    await canvases[r.index].screenshot({ path: png, animations: "disabled" });
    writeFileSync(join(out, `${r.id}.alt.txt`), `${r.alt}\n`);
    console.log(`wrote ${png} (${r.width * scale}×${r.height * scale}, ${r.size}) and ${r.id}.alt.txt`);
  }
} finally {
  await browser.close();
}
if (exitCode) fail("fix the errors above; nothing was written for those canvases");

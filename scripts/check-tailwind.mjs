#!/usr/bin/env node
// Checks that tailwind.css only points at tokens that exist in tokens.css, so a
// renamed or removed token can't leave a Tailwind utility reading an undefined
// variable, including in the component classes. Run with `npm run check`; the test
// passes other files as `check-tailwind.mjs <tokens.css> <tailwind.css>`.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const [tokensPath = join(root, "tokens.css"), tailwindPath = join(root, "tailwind.css")] = process.argv.slice(2);
const strip = (css) => css.replace(/\/\*[\s\S]*?\*\//g, "");
const tokens = new Set(
  [...strip(readFileSync(tokensPath, "utf8")).matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]),
);
const used = [...strip(readFileSync(tailwindPath, "utf8")).matchAll(/var\((--[\w-]+)/g)].map((m) => m[1]);

const missing = [...new Set(used.filter((name) => !tokens.has(name)))];
if (missing.length > 0) {
  console.error(`check-tailwind: tailwind.css uses tokens missing from tokens.css: ${missing.join(", ")}`);
  process.exit(1);
}
console.log(`check-tailwind: ${used.length} token references, all defined in tokens.css`);

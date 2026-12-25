// Builds the demo pages (demo/pages.mjs) and the three sample emails into dist/demo/, against the
// working copy of tokens.css and tailwind.css. Nothing here ships to consumers.
import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { compile, optimize } from "@tailwindcss/node";

import { CLASSES, PAGES } from "../demo/pages.mjs";
import { wrapDigest, wrapIncidentAlert, wrapSimpleMessage } from "../emails/index.js";
import { FIXTURES } from "./email-fixtures.js";

const root = fileURLToPath(new URL("..", import.meta.url));
const out = join(root, "dist", "demo");
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
for (const dir of ["fonts", "assets"]) cpSync(join(root, dir), join(out, dir), { recursive: true });

const compiler = await compile(
  '@import "tailwindcss";\n@import "./tokens.css";\n@import "./tailwind.css";\n',
  { base: root, onDependency() {} },
);

const files = {
  ...PAGES,
  "demo.css": optimize(compiler.build(CLASSES), { minify: false }).code,
  "email-incident.html": wrapIncidentAlert(FIXTURES.incident),
  "email-digest.html": wrapDigest(FIXTURES.digest),
  "email-simple.html": wrapSimpleMessage(FIXTURES.simple),
};
for (const [name, content] of Object.entries(files)) writeFileSync(join(out, name), content);

console.log(`Open ${join(out, "index.html")} in a browser.`);

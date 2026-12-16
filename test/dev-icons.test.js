// The environment stamp (§9.8) and the scene-ready-dev-icons command that writes an
// app's non-prod icons.
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { Resvg } from "@resvg/resvg-js";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { icoFromPngs, pngSize, stampDevIcon } from "../bin/dev-icon.js";

const root = fileURLToPath(new URL("..", import.meta.url));
const BIN = join(root, "bin", "scene-ready-dev-icons.js");
const AMBER = readFileSync(join(root, "tokens.css"), "utf8").match(/--env-amber:\s*(#[0-9A-F]{6})/i)[1];
const PRODUCT = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <title>Test</title><rect width="512" height="512" rx="96" fill="#1B2A4A"/><circle cx="256" cy="300" r="40" fill="#C8102E"/>
</svg>`;
const png = (svg, size) => new Resvg(svg, { fitTo: { mode: "width", value: size } }).render().asPng();

// The colour of one pixel of an SVG rendered at 512px.
function pixel(svg, x, y) {
  const img = new Resvg(svg, { fitTo: { mode: "width", value: 512 } }).render();
  const i = (y * img.width + x) * 4;
  const hex = [...img.pixels.subarray(i, i + 3)].map((v) => v.toString(16).padStart(2, "0")).join("");
  return `#${hex.toUpperCase()}`;
}

describe("stampDevIcon", () => {
  it("rings a product icon in amber and leaves its glyph alone", () => {
    const out = stampDevIcon(PRODUCT, { colour: AMBER });
    expect(pixel(out, 256, 10)).toBe(AMBER); // the ring, at the top edge
    expect(pixel(out, 256, 300)).toBe("#C8102E"); // the glyph
    expect(pixel(out, 256, 120)).toBe("#1B2A4A"); // the navy inside the ring
  });

  it("rings the parent favicon's disc with a circle", () => {
    const favicon = readFileSync(join(root, "assets", "scene-ready-favicon.svg"), "utf8");
    const out = stampDevIcon(favicon, { colour: AMBER });
    expect(out).toContain('<circle cx="256" cy="256" r="226"');
    expect(pixel(out, 256, 10)).toBe(AMBER);
    expect(pixel(out, 20, 20)).not.toBe(AMBER); // outside the disc stays clear
  });

  it("refuses an icon that isn't 512×512", () => {
    expect(() => stampDevIcon(PRODUCT.replace("0 0 512 512", "0 0 100 100"), { colour: AMBER })).toThrow(/viewBox/);
  });

  it("asks for the shape when it can't tell", () => {
    const bare = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M0 0h512v512H0z"/></svg>';
    expect(() => stampDevIcon(bare, { colour: AMBER })).toThrow(/--shape/);
    expect(stampDevIcon(bare, { colour: AMBER, shape: "square" })).toContain("<rect");
  });
});

describe("icoFromPngs", () => {
  it("indexes each PNG with its size and offset", () => {
    const pngs = [16, 32, 256].map((s) => png(PRODUCT, s));
    const ico = icoFromPngs(pngs);
    const view = new DataView(ico.buffer);
    expect([view.getUint16(0, true), view.getUint16(2, true), view.getUint16(4, true)]).toEqual([0, 1, 3]);
    expect([ico[6], ico[22], ico[38]]).toEqual([16, 32, 0]); // 256 is written as 0
    const offset = view.getUint32(6 + 16 + 12, true);
    expect(pngSize(ico.subarray(offset, offset + view.getUint32(6 + 16 + 8, true)))).toEqual({ width: 32, height: 32 });
  });
});

describe("scene-ready-dev-icons", () => {
  let dir;
  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), "dev-icons-"));
  });
  afterEach(() => rmSync(dir, { recursive: true, force: true }));
  const run = (...args) => execFileSync("node", [BIN, dir, ...args], { encoding: "utf8" });

  it("stamps the product icon and every product-icon PNG at its own size", () => {
    writeFileSync(join(dir, "product-icon.svg"), PRODUCT);
    writeFileSync(join(dir, "product-icon-192.png"), png(PRODUCT, 192));
    writeFileSync(join(dir, "product-icon-apple-touch.png"), png(PRODUCT, 180));
    writeFileSync(join(dir, "product-icon-maskable-512.png"), png(PRODUCT, 512));
    run();
    const out = join(dir, "dev-icons");
    expect(readdirSync(out).sort()).toEqual([
      "favicon.ico",
      "product-icon-192.png",
      "product-icon-apple-touch.png",
      "product-icon-maskable-512.png",
      "product-icon.svg",
    ]);
    expect(readFileSync(join(out, "product-icon.svg"), "utf8")).toContain(`stroke="${AMBER}"`);
    expect(pngSize(readFileSync(join(out, "product-icon-apple-touch.png")))).toEqual({ width: 180, height: 180 });
    const ico = readFileSync(join(out, "favicon.ico"));
    expect(ico.readUInt16LE(4)).toBe(4);
  });

  it("falls back to the parent favicon in an app without a product icon", () => {
    run();
    expect(readdirSync(join(dir, "dev-icons")).sort()).toEqual(["favicon.ico", "scene-ready-favicon.svg"]);
  });

  it("replaces what an earlier run wrote", () => {
    copyFileSync(join(root, "assets", "scene-ready-favicon.svg"), join(dir, "other.svg"));
    writeFileSync(join(dir, "product-icon.svg"), PRODUCT);
    run();
    run("--icon", join(dir, "other.svg"));
    expect(readdirSync(join(dir, "dev-icons")).sort()).toEqual(["favicon.ico", "other.svg"]);
  });
});

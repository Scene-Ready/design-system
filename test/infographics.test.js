// infographics.css (BRANDING §15) is built only from tokens: every colour is a token, and
// every custom property it reads is a token or one of its own --ig-* canvas values.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const root = fileURLToPath(new URL("..", import.meta.url));
const strip = (css) => css.replace(/\/\*[\s\S]*?\*\//g, "");
const tokens = strip(readFileSync(`${root}tokens.css`, "utf8"));
const css = strip(readFileSync(`${root}infographics/infographics.css`, "utf8"));
const defined = (src) => new Set([...src.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]));

// Set inline by the author, per element: a bar's length, a grid's column count and a
// figure marker's position.
const AUTHOR_SET = new Set(["--value", "--ig-cols", "--x", "--y"]);
const COLOR_PROPS = /^(color|background(-color|-image)?|border(-(top|right|bottom|left))?(-color)?|fill|stroke|outline(-color)?)$/;

function declarations(src) {
  return [...src.matchAll(/([\w-]+)\s*:\s*([^;{}]+);/g)].map((m) => [m[1], m[2].trim()]);
}

describe("infographics.css", () => {
  it("reads only tokens and its own canvas values", () => {
    const known = new Set([...defined(tokens), ...defined(css), ...AUTHOR_SET]);
    const used = [...css.matchAll(/var\((--[\w-]+)/g)].map((m) => m[1]);
    expect(used.filter((name) => !known.has(name))).toEqual([]);
  });

  it("names no colour literal", () => {
    const literal = /#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(|\b(white|black|red|navy|gray|grey)\b/i;
    const bad = declarations(css).filter(([prop, value]) => COLOR_PROPS.test(prop) && literal.test(value.replace(/url\([^)]*\)|var\([^)]*\)/g, "")));
    expect(bad).toEqual([]);
  });

  it("keeps literal font sizes in the canvas type scale", () => {
    const bad = declarations(css).filter(([prop, value]) => prop === "font-size" && !/^var\(--ig-text-[a-z]+\)$/.test(value));
    expect(bad).toEqual([]);
  });

  it("starts the canvas type scale at 24px", () => {
    const sizes = [...css.matchAll(/--ig-text-[a-z]+\s*:\s*(\d+)px/g)].map((m) => Number(m[1]));
    expect(Math.min(...sizes)).toBe(24);
  });

  it("points the mark at assets the package ships", () => {
    for (const [, path] of css.matchAll(/url\("\.\.\/([^"]+)"\)/g)) {
      expect(() => readFileSync(`${root}${path}`)).not.toThrow();
    }
  });
});

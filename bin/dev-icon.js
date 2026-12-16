// The environment stamp (BRANDING.md §9.8): a ring of --env-mark just inside an icon's
// edge, so a non-prod tab, bookmark or home-screen icon reads as different at 16px.
// Pure string and byte work, no dependencies; scene-ready-dev-icons rasterizes.

const SIZE = 512;
const STROKE = 60;

/**
 * Stamps the ring onto a 512×512 icon SVG: a product icon (navy rounded square, rx 96)
 * or the parent favicon (navy disc). The icon's own shapes are kept as they are.
 * @param {string} svg the icon's SVG source
 * @param {{ colour: string, shape?: "square" | "disc" }} options shape is read from the icon when left out
 * @returns {string} the stamped SVG
 */
export function stampDevIcon(svg, { colour, shape = iconShape(svg) }) {
  const open = svg.match(/<svg\b[^>]*>/);
  const close = svg.lastIndexOf("</svg>");
  if (!open || close === -1) throw new Error("not an SVG document");
  if (!/\bviewBox="0 0 512 512"/.test(open[0])) throw new Error('the icon needs viewBox="0 0 512 512"');
  const inner = svg.slice(open.index + open[0].length, close);
  const half = STROKE / 2;
  const ring =
    shape === "disc"
      ? `<circle cx="256" cy="256" r="${SIZE / 2 - half}" fill="none" stroke="${colour}" stroke-width="${STROKE}"/>`
      : // rx 66 puts the ring's outer corner at radius 96, the product icon's own.
        `<rect x="${half}" y="${half}" width="${SIZE - STROKE}" height="${SIZE - STROKE}" rx="66" fill="none" stroke="${colour}" stroke-width="${STROKE}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">${inner}${ring}</svg>\n`;
}

/** A product icon is a rounded square; the parent favicon is a disc. */
export function iconShape(svg) {
  if (/<rect\b[^>]*\brx="/.test(svg)) return "square";
  if (/<circle\b[^>]*\br="256"/.test(svg)) return "disc";
  throw new Error("can't tell the icon's shape: pass --shape square or --shape disc");
}

/**
 * Wraps a stamped icon for a maskable PWA icon: the icon at 80% on a full-bleed
 * background, so the ring sits inside the mask's safe zone.
 */
export function maskable(stamped, background) {
  const inner = stamped.slice(stamped.indexOf(">") + 1, stamped.lastIndexOf("</svg>"));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512"><rect width="512" height="512" fill="${background}"/><g transform="translate(51.2 51.2) scale(0.8)">${inner}</g></svg>\n`;
}

/** A PNG's width and height, from its IHDR chunk. */
export function pngSize(png) {
  const signature = [0x89, 0x50, 0x4e, 0x47];
  if (png.length < 24 || !signature.every((b, i) => png[i] === b)) throw new Error("not a PNG");
  const view = new DataView(png.buffer, png.byteOffset, png.byteLength);
  return { width: view.getUint32(16), height: view.getUint32(20) };
}

/**
 * Packs square PNGs into one .ico, each entry stored as PNG (every current browser
 * reads those).
 * @param {Uint8Array[]} pngs
 */
export function icoFromPngs(pngs) {
  const header = 6 + 16 * pngs.length;
  const total = header + pngs.reduce((n, p) => n + p.length, 0);
  const out = new Uint8Array(total);
  const view = new DataView(out.buffer);
  view.setUint16(2, 1, true); // type: icon
  view.setUint16(4, pngs.length, true);
  let offset = header;
  pngs.forEach((png, i) => {
    const { width, height } = pngSize(png);
    const entry = 6 + 16 * i;
    view.setUint8(entry, width >= 256 ? 0 : width);
    view.setUint8(entry + 1, height >= 256 ? 0 : height);
    view.setUint16(entry + 4, 1, true); // colour planes
    view.setUint16(entry + 6, 32, true); // bits per pixel
    view.setUint32(entry + 8, png.length, true);
    view.setUint32(entry + 12, offset, true);
    out.set(png, offset);
    offset += png.length;
  });
  return out;
}

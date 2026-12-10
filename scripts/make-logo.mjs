/**
 * Builds public/logo.png (transparent) from the master artwork.
 *
 *   node scripts/make-logo.mjs [source] [bg-hex]
 *
 * The master has an opaque cream background that is not exactly #F7F4EE, which
 * would show as a box. This removes it with "colour to alpha": each pixel's
 * opacity is how far it is from the background colour, and its colour is
 * un-mixed from the background, so anti-aliased edges stay clean on any surface.
 */
import sharp from "sharp";

const src = process.argv[2] ?? "src/assets/viharyatra-logo.png";
const bg = (process.argv[3] ?? "").replace("#", "");

const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: w, height: h } = info;

// Background colour = average of the four corners unless given.
let B;
if (bg.length === 6) B = [0, 2, 4].map((i) => parseInt(bg.slice(i, i + 2), 16));
else {
  const pts = [[2, 2], [w - 3, 2], [2, h - 3], [w - 3, h - 3]];
  B = [0, 1, 2].map((c) => Math.round(pts.reduce((s, [x, y]) => s + data[(y * w + x) * 4 + c], 0) / pts.length));
}
console.log("background", B);

const FLOOR = 0.07; // alpha below this is paper noise / soft halo -> fully transparent
const out = Buffer.alloc(w * h * 4);
for (let i = 0; i < w * h; i++) {
  const o = i * 4;
  let a = 0;
  for (let c = 0; c < 3; c++) {
    const v = data[o + c];
    const ac = v < B[c] ? (B[c] - v) / B[c] : (v - B[c]) / (255 - B[c]);
    if (ac > a) a = ac;
  }
  a = a <= FLOOR ? 0 : Math.min(1, (a - FLOOR) / (1 - FLOOR) * 1.0);
  if (a === 0) continue;
  for (let c = 0; c < 3; c++) {
    const v = B[c] + (data[o + c] - B[c]) / Math.max(a, 0.001);
    out[o + c] = Math.max(0, Math.min(255, Math.round(v)));
  }
  out[o + 3] = Math.round(a * 255);
}

await sharp(out, { raw: { width: w, height: h, channels: 4 } })
  .trim({ threshold: 1 }) // crop the empty margin
  .resize({ width: 1400, withoutEnlargement: true })
  .png({ compressionLevel: 9 })
  .toFile("public/logo.png");

const meta = await sharp("public/logo.png").metadata();
console.log("wrote public/logo.png", meta.width, "x", meta.height);

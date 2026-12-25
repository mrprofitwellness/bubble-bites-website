/* Makes the blank pack for "Make your own wrapper" from the real Orange pack:
   pack-shape.webp is its outline, pack-shade.webp its folds, seals and shine (dark and light, see-through).
   Run: node scripts/prepare-blank-pack.mjs */
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const at = (p) => fileURLToPath(new URL(`../public/images/${p}`, import.meta.url));
const { data, info } = await sharp(at("packaging/orange-inner.png")).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;
const lum = new Float32Array(W * H);
for (let i = 0; i < W * H; i++) lum[i] = 0.3 * data[i * 4] + 0.59 * data[i * 4 + 1] + 0.11 * data[i * 4 + 2];

const median = (a) => a.sort((x, y) => x - y)[a.length >> 1];
const SEAM = Math.round(H * 0.558);
const patch = (y0, y1) => { const v = []; for (let y = y0; y < y1; y += 2) for (let x = 90; x < W - 90; x += 3) v.push(lum[y * W + x]); return median(v); };
const base = [patch(110, 150), patch(H - 110, H - 70)];
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

const shade = Buffer.alloc(W * H * 4), shape = Buffer.alloc(W * H * 4);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  const i = y * W + x, a = data[i * 4 + 3];
  // The right side has printing near its edge, so it borrows the clean left side
  const from = x > W / 2 && y > H * 0.1 && y < H * 0.93 ? y * W + (W - 1 - x) : i;
  const real = data[from * 4 + 3] > 250 ? lum[from] / base[y < SEAM ? 0 : 1] - 1 : 0;
  // The printed middle can't be reused, so it gets the soft roundness of a filled bag instead
  const u = (x - W / 2) / (W / 2), v = y / H;
  const made = 0.10 * Math.exp(-(((u + 0.55) / 0.13) ** 2)) - 0.20 * smooth(0.55, 0.95, Math.abs(u)) + 0.04 * Math.cos(v * 9) * Math.abs(u);
  const inside = smooth(0.08, 0.105, v) * (1 - smooth(0.93, 0.95, v)) * (1 - smooth(0.76, 0.86, Math.abs(u)));
  const s = Math.max(-0.7, Math.min(0.7, real * (1 - inside) + made * inside));
  shape[i * 4 + 3] = a;
  const c = s > 0 ? 255 : 30;
  shade[i * 4] = c; shade[i * 4 + 1] = s > 0 ? 255 : 12; shade[i * 4 + 2] = s > 0 ? 255 : 6;
  shade[i * 4 + 3] = Math.round((Math.abs(s) * a) * (s > 0 ? 0.75 : 0.9));
}
const raw = { raw: { width: W, height: H, channels: 4 } };
await sharp(shape, raw).webp({ quality: 60, alphaQuality: 100 }).toFile(at("real/pack-shape.webp"));
await sharp(shade, raw).webp({ quality: 88, alphaQuality: 95 }).toFile(at("real/pack-shade.webp"));

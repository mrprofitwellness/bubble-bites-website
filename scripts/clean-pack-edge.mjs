// The pack pictures came with a white glare along the bottom seal, which shows as a pale line against a
// background in the pack's own colour. This gives the seal back its colour and keeps the shading of the ridges.
// node scripts/clean-pack-edge.mjs  (reads *-inner.png and the raw opened packs, writes new files)
import sharp from "sharp";

const at = (p) => new URL(`../public/images/${p}`, import.meta.url).pathname;
const luma = (r, g, b) => 0.3 * r + 0.59 * g + 0.11 * b;
const median = (list) => list.sort((a, b) => a - b)[list.length >> 1];

async function clean(from, to) {
  const { data, info } = await sharp(from).resize(730, 1000, { fit: "fill" }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  // The seal's own colour, from its left part where there is no glare
  const seal = [[], [], []];
  for (let y = 940; y < 975; y++) for (let x = 60; x < 200; x++) for (let c = 0; c < 3; c++) seal[c].push(data[(y * w + x) * 4 + c]);
  const base = seal.map(median);
  const level = luma(...base);
  for (let y = 925; y < h; y++) {
    const mix = Math.min(1, (y - 925) / 15);
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const light = Math.min(1.05, luma(data[i], data[i + 1], data[i + 2]) / level);
      for (let c = 0; c < 3; c++) data[i + c] = Math.min(255, data[i + c] * (1 - mix) + base[c] * light * mix);
    }
  }
  const out = await sharp(data, { raw: info }).webp({ quality: 90, alphaQuality: 100 }).toFile(to);
  console.log(to.split("/").pop(), base, out.size);
}

const opened = process.argv[2];
for (const id of ["orange", "hazelnut", "dark-chocolate"]) {
  await clean(at(`packaging/${id}-inner.png`), at(`packaging/${id}-pack.webp`));
  if (opened) await clean(`${opened}/open-${id}.png`, at(`real/opened-${id}.webp`));
}

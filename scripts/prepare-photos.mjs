/* Turns the brand's own photos and the rendered props into the pictures the website uses.
   Run: node scripts/prepare-photos.mjs <folder with cut-outs> <folder with renders> <folder with the social posts> */
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const [cut, render, posts] = process.argv.slice(2);
const OUT = fileURLToPath(new URL("../public/images/real/", import.meta.url));
const clear = { r: 0, g: 0, b: 0, alpha: 0 };

/** Trim the empty edges, then centre the object in a square */
async function square(file, name, size = 640, soft = false) {
  const trimmed = await sharp(file).trim({ background: clear, threshold: 8 }).toBuffer();
  let img = sharp(trimmed).resize(size, size, { fit: "contain", background: clear, kernel: "lanczos3" });
  if (soft) img = img.sharpen({ sigma: 1.1 }); // small originals, scaled up
  await img.webp({ quality: 84, alphaQuality: 90 }).toFile(`${OUT}${name}.webp`);
}

const cuts = { cocoa: "cocoa", choc: "chocolate", brahmi: "brahmi", shankh: "shankhpushpi", hazel: "hazelnut", powder: "powder", orange: "orange" };
const renders = { ball: "ball", bag: "bag", book: "book", sugar: "sugar", dabba: "lunchbox", shake: "shake", banana: "banana", maltitol: "maltitol", flavour: "flavour" };
await Promise.all([
  ...Object.entries(cuts).map(([f, n]) => square(path.join(cut, `${f}-cut.png`), n, 520, true)),
  ...Object.entries(renders).map(([f, n]) => square(path.join(render, `${f}.png`), n)),
  ...[["mascot", "mascot"], ["point", "mascot-point"], ["zing", "zing"], ["hazel", "hazel"], ["midnight", "midnight"]].map(([f, n]) => sharp(path.join(render, `${f}.png`)).resize(900, 1042, { fit: "fill" }).webp({ quality: 86, alphaQuality: 92 }).toFile(`${OUT}${n}.webp`)),
  sharp(path.join(cut, "melt-clean.png")).webp({ quality: 84 }).toFile(`${OUT}melt.webp`),
]);

// Both herbs together
const herb = (n) => sharp(`${OUT}${n}.webp`).resize(330, 330).toBuffer();
await sharp({ create: { width: 560, height: 560, channels: 4, background: clear } })
  .composite([{ input: await herb("shankhpushpi"), left: 215, top: 10 }, { input: await herb("brahmi"), left: 10, top: 215 }])
  .webp({ quality: 84 }).toFile(`${OUT}herbs.webp`);

// The child: more red wall on the left for the headline, cropped before the right edge
const kid = path.join(posts, "Post3-12062026.png");
const H = 1500, extra = 560, width = 2340;
const wall = await sharp(kid).extract({ left: 0, top: 0, width: 6, height: H }).resize(extra, H, { fit: "fill" }).toBuffer();
const photo = await sharp(kid).extract({ left: 0, top: 0, width, height: H }).toBuffer();
const wide = await sharp({ create: { width: extra + width, height: H, channels: 3, background: "#c0121d" } })
  .composite([{ input: wall, left: 0, top: 0 }, { input: photo, left: extra, top: 0 }]).png().toBuffer();
await sharp(wide).resize(2400).webp({ quality: 80 }).toFile(`${OUT}kid-wide.webp`);
await sharp(kid).extract({ left: 500, top: 60, width: 1600, height: 1440 }).resize(1200).webp({ quality: 80 }).toFile(`${OUT}kid.webp`);

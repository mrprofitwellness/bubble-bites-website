/* Renders the clay illustrations in public/images/clay from the shapes below.
   Run: node scripts/render-clay.mjs   (uses sharp, which ships with Next.js) */
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const OUT = fileURLToPath(new URL("../public/images/clay", import.meta.url));

// Each shape is lit separately, so every part looks like its own lump of clay.
const clay = (id, blur, depth) => `
<filter id="${id}" filterUnits="userSpaceOnUse" x="-500" y="-500" width="2200" height="2000" color-interpolation-filters="sRGB">
  <feGaussianBlur in="SourceAlpha" stdDeviation="${blur}" result="h"/>
  <feDiffuseLighting in="h" surfaceScale="${depth}" diffuseConstant="1.18" lighting-color="#fff" result="d"><feDistantLight azimuth="235" elevation="58"/></feDiffuseLighting>
  <feComposite in="SourceGraphic" in2="d" operator="arithmetic" k1="1" k2="0" k3="0" k4="0" result="lit"/>
  <feSpecularLighting in="h" surfaceScale="${depth}" specularConstant=".5" specularExponent="22" lighting-color="#fff" result="s"><feDistantLight azimuth="235" elevation="52"/></feSpecularLighting>
  <feComposite in="lit" in2="s" operator="arithmetic" k1="0" k2="1" k3=".55" k4="0" result="g"/>
  <feComposite in="g" in2="SourceAlpha" operator="in"/>
</filter>`;
const defs = `<defs>${clay("L", 14, 16)}${clay("M", 8, 10)}${clay("S", 4, 5)}</defs>`;
const g = (f, s) => `<g filter="url(#${f})">${s}</g>`;
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${defs}${body}</svg>`;
const line = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

const BAR = "#8A4F33", LIMB = "#5B3222", GLOVE = "#FFF8EE";
const hand = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})">${g("M",
  `<g fill="${GLOVE}"><circle r="37"/></g>` + line("M-22 -20 L-40 -58", GLOVE, 27) + line("M0 -26 L0 -76", GLOVE, 27) + line("M22 -20 L40 -58", GLOVE, 27) + line("M-28 10 L-60 -4", GLOVE, 26))}</g>`;
const shoe = (x, f) => `<g transform="translate(${x} 806) scale(${f} 1)">${g("M", `<path d="M-46 30 C-52 -34 -6 -50 20 -28 C38 -12 84 -8 88 30 Z" fill="#F59432"/>`)}${g("S", `<rect x="-54" y="22" width="148" height="28" rx="14" fill="${GLOVE}"/>`)}</g>`;

const mascotPose = (arms) => svg(760, 880,
  g("S", line("M312 650 L304 790", LIMB, 30)) + g("S", line("M438 650 L448 790", LIMB, 30)) + shoe(300, -1) + shoe(452, 1) +
  arms +
  g("L", `<rect x="196" y="120" width="368" height="560" rx="78" fill="${BAR}"/>`) +
  g("S", `<ellipse cx="318" cy="318" rx="60" ry="76" fill="#fff"/><ellipse cx="446" cy="318" rx="60" ry="76" fill="#fff"/>`) +
  g("S", `<ellipse cx="332" cy="330" rx="31" ry="43" fill="#2A1A2E"/><ellipse cx="432" cy="330" rx="31" ry="43" fill="#2A1A2E"/>`) +
  `<circle cx="343" cy="311" r="12" fill="#fff"/><circle cx="443" cy="311" r="12" fill="#fff"/>` +
  `<ellipse cx="250" cy="430" rx="32" ry="20" fill="#E9785E" opacity=".55"/><ellipse cx="512" cy="430" rx="32" ry="20" fill="#E9785E" opacity=".55"/>` +
  `<clipPath id="m"><path d="M284 428 Q382 462 480 428 Q474 552 382 554 Q290 552 284 428 Z"/></clipPath><g clip-path="url(#m)"><rect x="270" y="410" width="230" height="160" fill="#3A1620"/><ellipse cx="386" cy="546" rx="62" ry="40" fill="#F2705A"/><path d="M280 420 Q382 462 484 420 L478 452 Q382 486 288 452Z" fill="#fff"/></g>`);

const wave =
  g("S", line("M210 440 C130 440 108 370 108 262", LIMB, 30)) + g("S", line("M550 440 C640 452 672 400 654 296", LIMB, 30)) +
  hand(110, 232, -10) + `<g transform="translate(1300 0) scale(-1 1)">${hand(650, 268, -14)}</g>`.replace("translate(1300 0)", "translate(1302 0)");
const mascot = mascotPose(wave);
// One finger up and a hand on the hip, like the character on the packs
const fist = (x, y, body) => `<g transform="translate(${x} ${y})">${g("M", `<circle r="42" fill="${GLOVE}"/>` + body)}</g>`;
const mascotPoint = mascotPose(
  g("S", line("M210 440 C130 440 108 370 108 262", LIMB, 30)) + fist(108, 232, line("M4 -20 L4 -104", GLOVE, 30) + line("M-30 4 L-44 -26", GLOVE, 26)) +
  g("S", line("M550 420 C660 430 680 520 580 560", LIMB, 30)) + fist(574, 562, ""));

const hazelnut = svg(400, 400,
  g("L", `<path d="M200 48 C296 48 350 112 346 192 C342 268 268 316 214 362 Q200 374 186 362 C132 316 58 268 54 192 C50 112 104 48 200 48Z" fill="#B96C33"/>`) +
  g("M", `<path d="M200 44 C290 44 346 98 347 172 C322 196 300 160 274 172 C248 184 228 158 200 172 C172 186 150 160 124 174 C100 186 78 192 53 172 C54 98 110 44 200 44Z" fill="#F0CD9A"/>`) +
  g("S", `<circle cx="158" cy="232" r="12" fill="#3A2016"/><circle cx="242" cy="232" r="12" fill="#3A2016"/>`) + line("M178 256 Q200 280 222 256", "#3A2016", 9));

const seg = [...Array(8)].map((_, i) => `<path transform="rotate(${i * 45} 200 200)" d="M200 184 C176 150 166 110 178 92 Q200 80 222 92 C234 110 224 150 200 184Z" fill="#FF9D2E"/>`).join("");
const orange = svg(400, 400, g("L", `<circle cx="200" cy="200" r="158" fill="#F47B20"/>`) + g("M", `<circle cx="200" cy="200" r="130" fill="#FFE9BD"/>`) + g("S", seg));

const chocolate = svg(400, 400, `<g transform="rotate(-10 200 200)">` + g("L", `<rect x="66" y="66" width="268" height="268" rx="54" fill="#6B3C28"/>`) +
  [[92, 92], [208, 92], [92, 208], [208, 208]].map(([x, y]) => g("M", `<rect x="${x}" y="${y}" width="100" height="100" rx="26" fill="#8A5238"/>`)).join("") + `</g>`);

const leaf = (x, y, r, s, c) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${g("M", `<path d="M0 0 C-62 -44 -58 -124 0 -168 C58 -124 62 -44 0 0Z" fill="${c}"/>`)}${line("M0 -16 L0 -122", "#5E8F2A", 7)}</g>`;
const herb = svg(400, 400, g("S", line("M200 366 C196 300 204 240 200 176", "#6FA035", 20)) + leaf(196, 322, -66, .92, "#93C247") + leaf(204, 292, 62, .92, "#A8CE4B") + leaf(200, 236, -36, .86, "#A8CE4B") + leaf(202, 222, 38, .86, "#93C247") + leaf(200, 196, 0, .94, "#B7DB5C"));

const lunchbox = svg(400, 400, g("M", line("M142 132 C142 62 258 62 258 132", "#F59432", 28)) + g("L", `<rect x="44" y="122" width="312" height="222" rx="58" fill="#4FB4DE"/>`) +
  g("M", `<rect x="44" y="206" width="312" height="30" rx="15" fill="#FCDD45"/>`) + g("M", `<rect x="168" y="186" width="64" height="70" rx="20" fill="#F59432"/>`));

const cube = svg(400, 400, `<g transform="rotate(8 200 200)">` + g("L", `<rect x="92" y="96" width="216" height="216" rx="50" fill="#FFFDF8"/>`) +
  g("S", `<circle cx="162" cy="196" r="12" fill="#1B2F63"/><circle cx="238" cy="196" r="12" fill="#1B2F63"/>`) + line("M172 246 Q200 222 228 246", "#1B2F63", 9) + `</g>` +
  g("M", `<path d="M200 34 a166 166 0 1 0 .1 0Z M200 66 a134 134 0 1 1 -.1 0Z" fill-rule="evenodd" fill="#EF5B4C"/>` + line("M98 98 L302 302", "#EF5B4C", 32)));

const petal = (n, d, c) => [...Array(n)].map((_, i) => `<g transform="rotate(${(i * 360) / n} 200 190)">${g("M", `<path d="${d}" fill="${c}"/>`)}</g>`).join("");
const shankhpushpi = svg(400, 400, g("S", line("M200 220 C206 290 196 330 200 380", "#6FA035", 18)) + leaf(204, 350, 58, .62, "#A8CE4B") + leaf(196, 360, -60, .62, "#93C247") +
  petal(5, "M200 190 C130 150 130 60 200 44 C270 60 270 150 200 190Z", "#7C8FF0") + g("M", `<circle cx="200" cy="190" r="34" fill="#FFF8EE"/>`) + g("S", `<circle cx="200" cy="190" r="14" fill="#FCDD45"/>`));
const sprig = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})">${g("M", `<path d="M0 0 C-22 -30 -44 -70 -26 -96 Q0 -116 26 -96 C44 -70 22 -30 0 0Z" fill="${r % 2 ? "#5FAE4E" : "#7CC463"}"/>`)}</g>`;
const brahmi = svg(400, 400, g("S", line("M200 372 C190 300 212 220 200 130", "#5C9440", 18)) + [[200, 340, -74], [200, 332, 75], [200, 270, -66], [202, 262, 67], [202, 200, -58], [204, 192, 59]].map((a) => sprig(...a)).join("") +
  `<g transform="translate(80 -28) scale(.6)">${petal(5, "M200 190 C150 160 156 100 200 92 C244 100 250 160 200 190Z", "#FFFFFF")}${g("S", `<circle cx="200" cy="190" r="22" fill="#FCDD45"/>`)}</g>`);
const cocoa = svg(400, 400, `<g transform="rotate(38 200 200)">` + g("L", `<path d="M200 22 C292 50 314 150 304 214 C294 300 250 352 200 380 C150 352 106 300 96 214 C86 150 108 50 200 22Z" fill="#B5652F"/>`) +
  [[-52, .7], [0, 1], [52, .7]].map(([x, k]) => g("S", line(`M200 ${60} Q${200 + x * 1.5} 200 200 ${342}`, "#97501F", 14 * k))).join("") + `</g>`);
const face = (y, c) => g("S", `<circle cx="162" cy="${y}" r="12" fill="${c}"/><circle cx="238" cy="${y}" r="12" fill="${c}"/>`) + line(`M172 ${y + 30} Q200 ${y + 58} 228 ${y + 30}`, c, 9);
const maltitol = svg(400, 400, `<g transform="rotate(-8 200 200)">` + g("L", `<path d="M200 48 L324 118 Q338 126 338 142 V262 Q338 278 324 286 L214 350 Q200 358 186 350 L76 286 Q62 278 62 262 V142 Q62 126 76 118Z" fill="#E4F4FF"/>`) + face(190, "#1B2F63") + `</g>`);
const flavourDrop = svg(400, 400, g("L", `<path d="M200 36 C236 112 322 170 322 250 C322 320 268 366 200 366 C132 366 78 320 78 250 C78 170 164 112 200 36Z" fill="#F9A851"/>`) + face(244, "#3A2016"));
const shake = svg(400, 400, g("S", line("M232 128 L268 30", "#EF5B4C", 18)) + g("L", `<path d="M104 128 H296 L272 342 Q268 370 240 370 H160 Q132 370 128 342Z" fill="#C98F63"/>`) + g("M", `<path d="M88 132 C84 84 130 78 146 96 C160 56 226 52 244 92 C272 74 320 92 312 132 Q308 156 284 156 H116 Q92 156 88 132Z" fill="#FFF8EE"/>`) +
  g("S", `<rect x="136" y="82" width="34" height="30" rx="9" fill="#6B3C28" transform="rotate(-18 150 96)"/><rect x="196" y="72" width="32" height="28" rx="9" fill="#6B3C28" transform="rotate(14 210 86)"/>`) + face(236, "#3A2016"));
const banana = svg(400, 400, g("L", `<path d="M92 72 C96 190 170 268 318 262 Q356 262 352 298 C346 330 296 346 244 342 C118 332 44 218 52 86 Q56 58 76 56 Q92 56 92 72Z" fill="#FCDD45"/>`) + g("S", `<path d="M50 40 H92 Q98 60 92 82 H54 Q46 62 50 40Z" fill="#7A5230"/>`));
const ball = svg(400, 400, g("L", `<circle cx="200" cy="200" r="152" fill="#D8433A"/>`) + `<g transform="rotate(24 200 200)">` + line("M176 52 Q196 200 176 348", "#FFE9DD", 7) + line("M224 52 Q204 200 224 348", "#FFE9DD", 7) + [...Array(8)].map((_, i) => line(`M190 ${84 + i * 33} H210`, "#FFE9DD", 7)).join("") + `</g>`);
const bag = svg(400, 400, g("M", line("M150 86 C150 28 250 28 250 86", "#D97A1E", 24)) + g("L", `<path d="M78 190 C78 110 128 72 200 72 C272 72 322 110 322 190 V318 Q322 362 278 362 H122 Q78 362 78 318Z" fill="#F59432"/>`) + g("M", `<rect x="112" y="226" width="176" height="112" rx="34" fill="#FCDD45"/>`) + g("S", line("M144 262 H256", "#D97A1E", 12)) + g("S", `<rect x="190" y="258" width="22" height="38" rx="10" fill="#1B2F63"/>`));
const book = svg(400, 400, `<g transform="rotate(-8 200 200)">` + g("M", `<rect x="62" y="246" width="276" height="78" rx="22" fill="#4FB4DE"/>`) + g("S", `<rect x="86" y="264" width="252" height="42" rx="12" fill="#FFFDF8"/>`) + g("M", `<rect x="82" y="164" width="256" height="78" rx="22" fill="#A8CE4B"/>`) + g("S", `<rect x="82" y="182" width="232" height="42" rx="12" fill="#FFFDF8"/>`) + `</g>` +
  `<g transform="rotate(28 220 100)">` + g("S", `<rect x="110" y="84" width="190" height="34" rx="8" fill="#FCDD45"/><path d="M110 84 L72 101 L110 118Z" fill="#F0CD9A"/>`) + g("S", `<rect x="286" y="84" width="34" height="34" rx="10" fill="#EF5B4C"/>`) + `</g>`);

const sugar = svg(400, 400, `<g transform="rotate(-8 200 200)">` + g("L", `<rect x="62" y="62" width="276" height="276" rx="62" fill="#FFFDF8"/>`) +
  g("S", `<circle cx="150" cy="196" r="14" fill="#1B2F63"/><circle cx="250" cy="196" r="14" fill="#1B2F63"/>`) + line("M118 158 L168 174", "#1B2F63", 13) + line("M282 158 L232 174", "#1B2F63", 13) + line("M158 270 Q200 234 242 270", "#1B2F63", 13) + `</g>`);

(async () => {
  for (const [name, s, w] of [["mascot", mascot, 900], ["mascot-point", mascotPoint, 900], ["hazelnut", hazelnut, 400], ["orange", orange, 400], ["chocolate", chocolate, 400], ["herb", herb, 400], ["lunchbox", lunchbox, 400], ["no-sugar", cube, 400],
    ["shankhpushpi", shankhpushpi, 400], ["brahmi", brahmi, 400], ["cocoa", cocoa, 400], ["maltitol", maltitol, 400], ["flavour", flavourDrop, 400], ["shake", shake, 400], ["banana", banana, 400], ["ball", ball, 400], ["bag", bag, 400], ["book", book, 400], ["sugar", sugar, 400]]) {
    const i = await sharp(Buffer.from(s), { density: 144 }).resize(w).webp({ quality: 88 }).toFile(path.join(OUT, name + ".webp"));
    console.log(name, i.width, i.height, i.size);
  }
})();

"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const W = 730;
const H = 1000;
const SEAM = 558;

const colours = [
  ["Orange", "#e9591b"], ["Yellow", "#ffcf24"], ["Green", "#93c83e"], ["Teal", "#14625c"], ["Blue", "#35b8ee"],
  ["Purple", "#6f4bd8"], ["Pink", "#ff7fb0"], ["Red", "#c0121d"], ["White", "#fffdf8"], ["Chocolate", "#46302a"],
] as const;
const patterns = ["Plain", "Spots", "Stripes", "Stars"] as const;
const friends = [["zing", "Zing"], ["hazel", "Hazel"], ["midnight", "Midnight"], ["mascot-point", "The original"]] as const;
const flavours = ["Moon Dust", "Rocket Fudge", "Thunder Toffee", "Jungle Crunch", "Monsoon Mud", "Sleepy Tiger"];
const stickers = [["orange", "Orange"], ["banana", "Banana"], ["hazelnut", "Hazelnut"], ["cocoa", "Cocoa pod"], ["ball", "Cricket ball"], ["sugar", "Grumpy sugar cube"], ["book", "Books"], ["chocolate", "Chocolate"]] as const;
/** Where new stickers land, so nobody has to drag to get a good-looking pack */
const spots = [[140, 330], [592, 330], [130, 520], [600, 520], [135, 760], [598, 760], [150, 200], [580, 200]];
const MAX = spots.length;
const SIZE = 150;

type Sticker = { id: number; image: string; label: string; x: number; y: number };
type Design = { top: string; bottom: string; pattern: (typeof patterns)[number]; friend: string; flavour: string };

const any = <T,>(list: readonly T[]) => list[Math.floor(Math.random() * list.length)];

const cache = new Map<string, Promise<HTMLImageElement>>();
function picture(src: string) {
  let img = cache.get(src);
  if (!img) {
    img = new Promise((resolve, reject) => {
      const i = new window.Image();
      i.onload = () => resolve(i);
      i.onerror = () => { cache.delete(src); reject(new Error(`Could not load ${src}`)); };
      i.src = src;
    });
    cache.set(src, img);
  }
  return img;
}
const real = (name: string) => picture(`/images/real/${name}.webp`);

/** Dark letters on light colours, light letters on dark ones */
function letters(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => (parseInt(hex.slice(i, i + 2), 16) / 255) ** 2.2);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.2 ? "#2b130a" : "#fffdf8";
}

function drawPattern(c: CanvasRenderingContext2D, pattern: Design["pattern"], hex: string, y0: number, y1: number) {
  if (pattern === "Plain") return;
  c.save();
  c.beginPath();
  c.rect(0, y0, W, y1 - y0);
  c.clip();
  c.fillStyle = letters(hex) === "#2b130a" ? "rgb(255 255 255 / .38)" : "rgb(255 255 255 / .16)";
  if (pattern === "Stripes") {
    for (let x = -H; x < W; x += 92) {
      c.beginPath();
      c.moveTo(x, H); c.lineTo(x + 46, H); c.lineTo(x + 46 + H * 0.6, 0); c.lineTo(x + H * 0.6, 0);
      c.fill();
    }
  } else {
    for (let row = 0, y = 40; y < H; y += 74, row++) {
      for (let x = row % 2 ? 24 : 70; x < W; x += 92) {
        c.beginPath();
        if (pattern === "Spots") c.arc(x, y, 17, 0, Math.PI * 2);
        else for (let i = 0; i < 10; i++) {
          const a = (i * Math.PI) / 5 - Math.PI / 2, r = i % 2 ? 9 : 21;
          c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
        }
        c.fill();
      }
    }
  }
  c.restore();
}

/** Write on one line, shrinking the letters until they fit */
function write(c: CanvasRenderingContext2D, text: string, font: string, size: number, y: number, room: number) {
  c.font = `${size}px ${font}`;
  const wide = c.measureText(text).width;
  if (wide > room) c.font = `${(size * room) / wide}px ${font}`;
  c.fillText(text, W / 2, y);
}

async function draw(canvas: HTMLCanvasElement, d: Design, name: string, placed: Sticker[], current: () => boolean) {
  const font = getComputedStyle(canvas).fontFamily;
  const [shape, shade, logo, friend, ...stuck] = await Promise.all([
    real("pack-shape"), real("pack-shade"), picture("/images/logos/logo-full.webp"), real(d.friend), ...placed.map((s) => real(s.image)),
    document.fonts.load(`80px ${font}`).catch(() => null),
  ]) as HTMLImageElement[];
  if (!current()) return;

  const c = canvas.getContext("2d")!;
  c.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
  c.globalCompositeOperation = "source-over";
  c.clearRect(0, 0, W, H);
  c.fillStyle = d.top; c.fillRect(0, 0, W, SEAM);
  c.fillStyle = d.bottom; c.fillRect(0, SEAM, W, H - SEAM);
  drawPattern(c, d.pattern, d.top, 0, SEAM);
  drawPattern(c, d.pattern, d.bottom, SEAM, H);

  const lw = 300, lh = (lw * logo.height) / logo.width;
  c.drawImage(logo, (W - lw) / 2, 100, lw, lh);
  c.drawImage(friend, W / 2 - 195, 248, 390, (390 * 1042) / 900);

  c.textAlign = "center";
  c.fillStyle = letters(d.bottom);
  write(c, name ? `${name}'s` : "My own", font, 104, 792, 500);
  write(c, d.flavour, font, 58, 862, 480);

  placed.forEach((s, i) => c.drawImage(stuck[i], s.x - SIZE / 2, s.y - SIZE / 2, SIZE, SIZE));

  // Cut out the pack, then lay the real folds and shine over everything
  c.globalCompositeOperation = "destination-in";
  c.drawImage(shape, 0, 0, W, H);
  c.globalCompositeOperation = "source-over";
  c.drawImage(shade, 0, 0, W, H);
}

function Choice({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-3 font-display text-2xl leading-none">{label}</legend>
      <div className="flex flex-wrap gap-x-2.5 gap-y-4">{children}</div>
    </fieldset>
  );
}

const chip = "slab slab-sm press min-h-12 px-4 font-display text-lg leading-none aria-pressed:[--c:var(--sun)]";

export default function WrapperMaker() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [design, setDesign] = useState<Design>({ top: "#ff7fb0", bottom: "#ffcf24", pattern: "Spots", friend: "zing", flavour: flavours[0] });
  const [name, setName] = useState("");
  const [placed, setPlaced] = useState<Sticker[]>([]);
  const [message, setMessage] = useState("");
  const nextId = useRef(1);
  const drag = useRef<{ id: number; dx: number; dy: number } | null>(null);
  const set = (part: Partial<Design>) => setDesign((d) => ({ ...d, ...part }));
  const clean = name.trim();

  useEffect(() => {
    let live = true;
    if (canvas.current) draw(canvas.current, design, clean, placed, () => live).catch(() => live && setMessage("A picture didn't load. Check your internet and try again."));
    return () => { live = false; };
  }, [design, clean, placed]);

  const stick = (image: string, label: string) => {
    setMessage(placed.length >= MAX ? "That's as many as will fit. Take one off first." : `${label} added. Drag it wherever you like.`);
    if (placed.length >= MAX) return;
    const [x, y] = spots.find(([sx, sy]) => !placed.some((s) => Math.hypot(s.x - sx, s.y - sy) < 90)) ?? [W / 2, 640];
    setPlaced([...placed, { id: nextId.current++, image, label, x, y }]);
  };
  const move = (id: number, x: number, y: number) =>
    setPlaced((all) => all.map((s) => (s.id === id ? { ...s, x: Math.min(W - 60, Math.max(60, x)), y: Math.min(H - 80, Math.max(80, y)) } : s)));
  const remove = (id: number) => setPlaced((all) => all.filter((s) => s.id !== id));

  /** Where the pointer is, in the pack's own units */
  const point = (e: React.PointerEvent) => {
    const box = canvas.current!.getBoundingClientRect();
    return [((e.clientX - box.left) / box.width) * W, ((e.clientY - box.top) / box.height) * H];
  };

  const surprise = () => {
    const top = any(colours)[1];
    set({ top, bottom: any(colours.filter((c) => c[1] !== top))[1], pattern: any(patterns), friend: any(friends)[0], flavour: any(flavours) });
    setMessage("Shaken up!");
  };

  const save = async () => {
    const pack = canvas.current;
    if (!pack) return;
    // A poster with the pack in the middle, the right shape for phones and printing
    const out = document.createElement("canvas");
    out.width = 1080; out.height = 1350;
    const c = out.getContext("2d")!;
    c.fillStyle = "#fff4e0"; c.fillRect(0, 0, 1080, 1350);
    c.shadowColor = "rgb(43 19 10 / .35)"; c.shadowBlur = 40; c.shadowOffsetY = 24;
    c.drawImage(pack, 540 - 418, 55, 836, 1145);
    c.shadowColor = "transparent";
    c.fillStyle = "#2b130a"; c.textAlign = "center"; c.font = `38px ${getComputedStyle(pack).fontFamily}`;
    c.fillText("Made at bubblebiteskids.com", 540, 1290);
    const blob = await new Promise<Blob | null>((r) => out.toBlob(r, "image/png"));
    if (!blob) return setMessage("That didn't save. Please try again.");
    const file = new File([blob], "my-bubble-bites-wrapper.png", { type: "image/png" });
    // Phones have no simple "download", so they get their own save and share menu
    if (matchMedia("(pointer: coarse)").matches && navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ files: [file] });
        setMessage("All done!");
        return;
      } catch (e) {
        if ((e as Error).name === "AbortError") return;
      }
    }
    const url = URL.createObjectURL(blob);
    const a = Object.assign(document.createElement("a"), { href: url, download: file.name });
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    setMessage("Saved! Look in your downloads.");
  };

  return (
    <div className="mx-auto grid max-w-7xl gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
      {/* Stays in view while you choose: beside the choices on large screens, above them on phones */}
      <div className="sticky top-[4.4rem] z-20 mx-[calc(-1*var(--side))] grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-5 bg-sky-pale px-(--side) pb-3 pt-6 shadow-[0_10px_10px_-10px_rgb(43_19_10/.35)] lg:top-28 lg:mx-0 lg:block lg:self-start lg:rounded-3xl lg:bg-caramel lg:p-10 lg:shadow-none">
        <div className="relative w-[min(38vw,24svh)] lg:mx-auto lg:w-full lg:max-w-[min(26rem,52svh)]">
          <canvas ref={canvas} width={1095} height={1500} role="img" aria-label={`Your wrapper: ${clean ? `${clean}'s` : "My own"} ${design.flavour}, with ${placed.length} ${placed.length === 1 ? "sticker" : "stickers"}`} className="food h-auto w-full font-display" />
          {/* The stickers are painted on the pack; these invisible handles sit on top so they can be dragged, or moved with the arrow keys */}
          {placed.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-label={`${s.label} sticker. Arrow keys move it, Delete takes it off.`}
              className="absolute w-[20.5%] -translate-x-1/2 -translate-y-1/2 cursor-grab touch-none rounded-full active:cursor-grabbing"
              style={{ left: `${(s.x / W) * 100}%`, top: `${(s.y / H) * 100}%`, aspectRatio: 1 }}
              onPointerDown={(e) => {
                const [x, y] = point(e);
                drag.current = { id: s.id, dx: s.x - x, dy: s.y - y };
                e.currentTarget.setPointerCapture(e.pointerId);
              }}
              onPointerMove={(e) => {
                if (drag.current?.id !== s.id) return;
                const [x, y] = point(e);
                move(s.id, x + drag.current.dx, y + drag.current.dy);
              }}
              onPointerUp={() => { drag.current = null; }}
              onPointerCancel={() => { drag.current = null; }}
              onKeyDown={(e) => {
                const by = ({ ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] } as Record<string, number[]>)[e.key];
                if (by) { e.preventDefault(); move(s.id, s.x + by[0], s.y + by[1]); }
                if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); remove(s.id); }
              }}
            />
          ))}
        </div>
        <div className="flex flex-col gap-4 lg:mt-7 lg:flex-row lg:flex-wrap lg:justify-center lg:gap-3">
          <button type="button" onClick={save} className="slab slab-sm press btn max-lg:!px-2 max-sm:!text-lg [--c:var(--sun)]">Save my wrapper</button>
          <button type="button" onClick={surprise} className="slab slab-sm press btn max-lg:!px-2 max-sm:!text-lg">Surprise me</button>
        </div>
        <p role="status" className="col-span-2 mt-2 min-h-6 text-center font-semibold lg:mt-4 lg:text-lg">{message}</p>
      </div>

      <div className="grid content-start gap-9">
        <div>
          <label htmlFor="maker-name" className="mb-3 block font-display text-2xl leading-none">Your first name or nickname</label>
          <input id="maker-name" value={name} onChange={(e) => setName(e.target.value)} maxLength={12} autoComplete="off" spellCheck={false} aria-describedby="maker-note" className="well h-14 w-full max-w-sm px-4 font-display text-2xl" />
          <p id="maker-note" className="mt-2 text-base text-ink-soft">It stays on this device. We never see it.</p>
        </div>

        <Choice label="What flavour is it?">
          {flavours.map((f) => <button key={f} type="button" aria-pressed={design.flavour === f} onClick={() => set({ flavour: f })} className={chip}>{f}</button>)}
        </Choice>

        {(["top", "bottom"] as const).map((half) => (
          <Choice key={half} label={half === "top" ? "Top colour" : "Bottom colour"}>
            {colours.map(([label, hex]) => (
              <button key={hex} type="button" aria-label={label} aria-pressed={design[half] === hex} onClick={() => set({ [half]: hex })} className="size-12 cursor-pointer rounded-xl border-2 border-ink/25 outline-offset-2 transition-transform active:scale-95 aria-pressed:border-milk aria-pressed:ring-4 aria-pressed:ring-ink" style={{ backgroundColor: hex }} />
            ))}
          </Choice>
        ))}

        <Choice label="Pattern">
          {patterns.map((p) => <button key={p} type="button" aria-pressed={design.pattern === p} onClick={() => set({ pattern: p })} className={chip}>{p}</button>)}
        </Choice>

        <Choice label="Who lives inside?">
          {friends.map(([image, label]) => (
            <button key={image} type="button" aria-pressed={design.friend === image} onClick={() => set({ friend: image })} className="slab slab-sm press w-[calc(50%-.35rem)] px-2 pb-3 pt-2 font-display text-lg leading-none sm:w-32 aria-pressed:[--c:var(--sun)]">
              <Image src={`/images/real/${image}.webp`} alt="" width={900} height={1042} sizes="112px" className="mx-auto mb-1 h-auto w-24" />
              {label}
            </button>
          ))}
        </Choice>

        <Choice label="Stickers">
          {stickers.map(([image, label]) => (
            <button key={image} type="button" aria-label={`Add ${label} sticker`} onClick={() => stick(image, label)} className="slab slab-sm press grid size-20 place-items-center">
              <Image src={`/images/real/${image}.webp`} alt="" width={640} height={640} sizes="64px" className="size-16 object-contain" />
            </button>
          ))}
          <div className="flex w-full gap-5">
            <button type="button" disabled={!placed.length} onClick={() => remove(placed[placed.length - 1].id)} className="min-h-11 font-bold underline underline-offset-4 disabled:opacity-45">Take off the last one</button>
            <button type="button" disabled={!placed.length} onClick={() => setPlaced([])} className="min-h-11 font-bold underline underline-offset-4 disabled:opacity-45">Take them all off</button>
          </div>
        </Choice>
      </div>
    </div>
  );
}

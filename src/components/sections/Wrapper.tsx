"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { createCutter, CUT, ROOM } from "@/lib/cutter";
import { hush, slideOut, snip, wakeSound } from "@/lib/sounds";
import type { Product } from "@/data/products";

export type Stage = "shut" | "opening" | "open";

const PACK = "(min-width: 1024px) 440px, 70vw";
/** Everything below the cut, while the pack is still flat */
const below = `inset(${CUT * 100}% 0 0 0)`;
const strip = `inset(0 0 ${100 - CUT * 100}% 0)`;
/** What bursts out with the bar. x and y are the resting place, in % of the pack; `fruit` is whatever the flavour tastes of. */
const burst = [
  { src: "piece-2", x: -20, y: -21, w: 44, turn: -8, front: false },
  { src: "piece-1", x: 20, y: -43, w: 20, turn: 14, front: false },
  { src: "fruit", x: 50, y: -46, w: 25, turn: -12, front: false },
  { src: "piece-3", x: 86, y: -36, w: 25, turn: 10, front: false },
  { src: "fruit", x: -34, y: 30, w: 19, turn: 16, front: false },
  { src: "piece-1", x: 113, y: 86, w: 15, turn: -30, front: true },
];
const pct = (n: number) => `${n * 100}%`;

type Props = {
  product: Product;
  /** Every pack this wrapper can turn into, so changing flavour never waits for a picture */
  packs: Product[];
  stage: Stage;
  /** The scissors have started */
  onStart?: () => void;
  /** The top is off and the bar is on its way out */
  onCut: () => void;
  /** The bar has landed in front of its wrapper */
  onLanded: () => void;
  landing?: boolean;
};

/**
 * A pack you cut open along the top, by tapping it or by pulling the scissors across.
 * The bar slides out of the foil, jumps clear and turns out to be somebody.
 * The steps are in globals.css under "Opening a wrapper"; the falling strip is drawn by lib/cutter.
 */
export default function Wrapper({ product: p, packs, stage, onStart, onCut, onLanded, landing = false }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const cutter = useRef<ReturnType<typeof createCutter> | null>(null);
  const busy = useRef(false);
  const start = useRef(0);
  const width = useRef(1);
  const pulled = useRef<number | null>(null);
  const shut = stage === "shut";

  // Closing the pack, changing flavour or leaving the page stops whatever is still moving
  useEffect(() => {
    if (!shut) return;
    busy.current = false;
    cutter.current?.reset();
    cutter.current = null;
    hush();
  }, [shut, p.id]);
  useEffect(() => () => {
    cutter.current?.reset();
    hush();
  }, []);

  // Fetch the turning bar once the page is quiet, so it is ready before anybody has cut the pack
  useEffect(() => {
    const load = () => {
      for (const file of ["bar-spin", "piece-1", "piece-2", "piece-3"]) new window.Image().src = `/images/real/${file}.webp`;
    };
    const timer = setTimeout(load, 2500);
    return () => clearTimeout(timer);
  }, []);

  const begin = () => {
    const pack = root.current?.querySelector<HTMLImageElement>(`[data-front="${p.id}"]`);
    if (!root.current || !canvas.current || !pack?.naturalWidth) return null;
    onStart?.();
    cutter.current?.reset();
    cutter.current = createCutter({
      root: root.current,
      canvas: canvas.current,
      pack,
      colours: [p.top, p.bottom],
      onSnip: () => {
        snip();
        navigator.vibrate?.(8);
      },
      onDone: () => {
        slideOut();
        onCut();
      },
    });
    return cutter.current;
  };

  const cutThrough = () => {
    if (busy.current) return;
    wakeSound();
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const c = calm ? null : (cutter.current ?? begin());
    busy.current = true;
    if (c) return c.finish();
    // Less motion, or the picture is still loading: open it straight away
    onStart?.();
    snip();
    onCut();
    onLanded();
  };

  return (
    <div ref={root} className="wrapper relative aspect-[730/1000] w-full" data-stage={stage}>
      <div className={`absolute inset-0 origin-bottom transition-transform duration-[800ms] ease-[cubic-bezier(.3,0,.2,1)] ${shut ? "scale-[1.3]" : "lg:in-[#home]:scale-[.95]"}`}>
        <span className="absolute inset-x-[2%] -bottom-[2.5%] h-[7%] rounded-[50%] bg-ink/35 blur-md" aria-hidden />

        {!shut && (
          <>
            {burst.map((c, i) => (
              <div key={i} className="wrapper-chunk absolute" style={{ left: pct(c.x / 100), top: pct(c.y / 100), width: pct(c.w / 100), zIndex: c.front ? 5 : 0, "--fx": `${50 - c.x - c.w / 2}cqw`, "--fy": `${(12 - c.y) * 1.37}cqw`, "--turn": `${c.turn}deg`, "--late": `${i * 35}ms` } as React.CSSProperties} aria-hidden>
                <Image src={c.src === "fruit" ? (p.id === "dark-chocolate" ? "/images/real/cocoa.webp" : p.photo) : `/images/real/${c.src}.webp`} alt="" width={400} height={400} sizes="200px" className="food h-auto w-full" loading="eager" />
              </div>
            ))}
            {/* The far side of the foil, seen through the open mouth */}
            <div className="wrapper-pack absolute inset-0" aria-hidden>
              <Image src="/images/real/open-back.webp" alt="" width={730} height={1000} sizes={PACK} className="absolute inset-0 h-full w-full" loading="eager" />
            </div>
          </>
        )}

        {/* The bar, and who it turns out to be */}
        <div
          className="wrapper-bar absolute left-[var(--friend)] top-[8%] h-[96%] w-[113.6%]"
          onAnimationEnd={(e) => e.target === e.currentTarget && onLanded()}
        >
          <Image src="/images/real/bar-gloss.webp" alt="" width={600} height={880} sizes="(min-width: 1024px) 200px, 30vw" className="wrapper-choc absolute left-[25%] top-[17.5%] h-[65%] w-[50%]" loading="eager" fetchPriority="low" />
          {/* The same bar turning in the air: 24 pictures side by side, played one after another */}
          <span className="wrapper-turn absolute left-[25%] top-[17.5%] h-[65%] w-[50%]" />
          <Image src={p.character.image} alt={shut ? "" : `${p.character.name}, a smiling chocolate bar, standing in front of the empty ${p.name} wrapper`} width={900} height={1042} sizes="(min-width: 1024px) 380px, 60vw" className="wrapper-friend food absolute inset-0 h-full w-full" loading="eager" fetchPriority="low" />
        </div>

        <div className="wrapper-pack absolute inset-0 z-[2]">
          {packs.map((f) => (
            <div key={f.id} className={`absolute inset-0 ${f.id === p.id ? (landing ? "land" : "") : "invisible"}`}>
              <Image data-front={f.id} data-pack={f.id === p.id ? "" : undefined} src={f.packagingInner} alt={`${f.name} Bubble Bites bar, ${f.weight}`} width={730} height={1000} sizes={PACK} style={{ clipPath: below }} className="wrapper-front absolute inset-0 h-full w-full" loading="eager" fetchPriority={f.id === packs[0].id ? "high" : "low"} />
              {shut && <Image src={f.packagingInner} alt="" width={730} height={1000} sizes={PACK} loading="eager" fetchPriority={f.id === packs[0].id ? "high" : "low"} style={{ clipPath: strip }} className="wrapper-strip absolute inset-0 h-full w-full" />}
            </div>
          ))}
          {!shut && <Image src={`/images/real/opened-${p.id}.webp`} alt="" width={730} height={1000} sizes={PACK} className="absolute inset-0 h-full w-full" loading="eager" />}
        </div>

        {shut && (
          <button
            type="button"
            aria-label={`Cut open the ${p.name} wrapper`}
            className="group absolute left-[-22%] right-[-3%] top-[-17%] z-[6] h-[34%] cursor-grab touch-pan-y select-none rounded-2xl active:cursor-grabbing"
            onPointerDown={(e) => {
              if (busy.current) return;
              start.current = e.clientX;
              width.current = root.current!.firstElementChild!.getBoundingClientRect().width;
              pulled.current = null;
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              if (busy.current || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
              const by = (e.clientX - start.current) / width.current;
              if (pulled.current === null && by < 0.03) return;
              if (pulled.current === null) {
                wakeSound();
                if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) begin();
              }
              pulled.current = by;
              cutter.current?.pull(by);
            }}
            onPointerUp={() => {
              if (pulled.current === null || busy.current) return;
              if (pulled.current > 0.35) cutThrough();
              else {
                cutter.current?.giveUp();
                cutter.current = null;
              }
            }}
            onPointerCancel={() => {
              if (!busy.current) cutter.current?.giveUp();
              cutter.current = null;
              pulled.current = null;
            }}
            onClick={() => {
              if (pulled.current === null) cutThrough();
              pulled.current = null;
            }}
          >
            <span className="wrapper-label absolute bottom-[56%] left-[57.6%] -translate-x-1/2 whitespace-nowrap rounded-lg bg-milk px-2.5 py-1.5 font-display text-[.8rem] leading-none text-ink sm:text-sm">Cut here to open</span>
          </button>
        )}

        {/* The scissors, waiting where the cut starts */}
        <div className="wrapper-tools pointer-events-none absolute inset-x-0 z-[7] h-0" style={{ top: pct(CUT) }} aria-hidden>
          <svg viewBox="0 0 120 80" key={p.id} className="wrapper-scissors absolute w-[24%] overflow-visible">
            {[1, -1].map((side) => (
              <g key={side} className="blade" style={{ "--side": side } as React.CSSProperties}>
                <path d={`M68 40 L116 ${40 - side * 1} Q120 40 116 ${40 + side * 2} L72 ${40 + side * 9} Z`} fill="#eef3f5" stroke="#2b130a" strokeWidth="2.5" strokeLinejoin="round" />
                <path d={`M74 ${40 + side * 6} L48 ${40 - side * 9}`} stroke="#2b130a" strokeWidth="13" strokeLinecap="round" />
                <path d={`M72 ${40 + side * 5} L48 ${40 - side * 9}`} stroke="#ffcf24" strokeWidth="8" strokeLinecap="round" />
                <ellipse cx="28" cy={40 - side * 17} rx="21" ry="13" fill="none" stroke="#2b130a" strokeWidth="13" transform={`rotate(${side * 14} 28 ${40 - side * 17})`} />
                <ellipse cx="28" cy={40 - side * 17} rx="21" ry="13" fill="none" stroke="#ffcf24" strokeWidth="8" transform={`rotate(${side * 14} 28 ${40 - side * 17})`} />
              </g>
            ))}
            <circle cx="72" cy="40" r="4" fill="#2b130a" />
          </svg>
        </div>

        <canvas
          ref={canvas}
          className="pointer-events-none absolute z-[5] max-w-none"
          style={{ left: pct(-ROOM.x), top: pct(-ROOM.top), width: pct(1 + 2 * ROOM.x), height: pct(1 + ROOM.top + ROOM.bottom) }}
          aria-hidden
        />

        {/* Loaded ahead of time, so the pack never opens onto nothing */}
        {shut && ["open-back", `opened-${p.id}`].map((n) => <Image key={n} src={`/images/real/${n}.webp`} alt="" width={730} height={1000} sizes={PACK} className="invisible absolute inset-0 -z-10 h-full w-full" loading="eager" fetchPriority="low" />)}

        {stage === "open" && (
          <p className="jelly slab slab-sm absolute bottom-[95%] left-[calc(var(--friend)+52%)] z-[6] max-sm:left-auto max-sm:right-[-42%] lg:left-auto lg:right-[-21%] whitespace-nowrap px-4 py-3 font-display text-xl leading-none after:absolute after:-bottom-2 after:left-5 after:border-x-8 after:border-t-[10px] after:border-x-transparent after:border-t-milk lg:text-2xl" aria-hidden>
            Hi, I&apos;m {p.character.name}!
          </p>
        )}
      </div>
    </div>
  );
}

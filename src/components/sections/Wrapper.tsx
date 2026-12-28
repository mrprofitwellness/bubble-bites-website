"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { createCutter, CUT, ROOM } from "@/lib/cutter";
import { hush, slideOut, snip, wakeSound } from "@/lib/sounds";
import type { Product } from "@/data/products";

export type Stage = "shut" | "opening" | "open";

const PACK = "(min-width: 1024px) 440px, 70vw";
const steps = Array.from({ length: 21 }, (_, i) => i / 20);
/** Everything below the cut. `bow` bends the top edge, so the mouth of the wrapper can open. */
const below = (bow: number) => `polygon(${steps.map((x) => `${x * 100}% ${(CUT * 100 + bow * Math.sin(Math.PI * x)).toFixed(2)}%`).join(", ")}, 100% 101%, 0 101%)`;
const strip = `inset(0 0 ${100 - CUT * 100}% 0)`;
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
      <div className={`absolute inset-0 origin-bottom transition-transform duration-500 ease-out ${shut ? "scale-[1.3]" : ""}`}>
        <span className="absolute inset-x-[2%] -bottom-[2.5%] h-[7%] rounded-[50%] bg-ink/35 blur-md" aria-hidden />

        {/* The far side of the foil, seen through the open mouth */}
        <div className="wrapper-pack absolute inset-0" aria-hidden>
          <span className="foil absolute inset-0" style={{ clipPath: below(shut ? 0 : -3) }} />
        </div>

        {/* The bar, and who it turns out to be */}
        <div
          className="wrapper-bar absolute left-[3%] top-[8%] h-[96%] w-[113.6%]"
          onAnimationEnd={(e) => e.target === e.currentTarget && onLanded()}
        >
          <Image src="/images/real/bar.webp" alt="" width={600} height={880} sizes="(min-width: 1024px) 200px, 30vw" className="wrapper-choc absolute left-[26%] top-[19%] h-[62%] w-[48%]" loading="eager" />
          <Image src={p.character.image} alt={shut ? "" : `${p.character.name}, a smiling chocolate bar, standing in front of the empty ${p.name} wrapper`} width={900} height={1042} sizes="(min-width: 1024px) 380px, 60vw" className="wrapper-friend food absolute inset-0 h-full w-full" loading="eager" />
        </div>

        <div className="wrapper-pack absolute inset-0 z-[2]">
          <span className="foil foil-lip absolute inset-0" style={{ clipPath: below(shut ? 0 : 2.4) }} aria-hidden />
          {packs.map((f) => (
            <div key={f.id} className={`absolute inset-0 ${f.id === p.id ? (landing ? "land" : "") : "invisible"}`}>
              <Image data-front={f.id} data-pack={f.id === p.id ? "" : undefined} src={f.packagingInner} alt={`${f.name} Bubble Bites bar, ${f.weight}`} width={730} height={1000} sizes={PACK} style={{ clipPath: below(shut ? 0 : 3.2) }} className="wrapper-front absolute inset-0 h-full w-full" priority={f.id === packs[0].id} loading={f.id === packs[0].id ? undefined : "eager"} />
              {shut && <Image src={f.packagingInner} alt="" width={730} height={1000} sizes={PACK} loading="eager" style={{ clipPath: strip }} className="wrapper-strip absolute inset-0 h-full w-full" />}
            </div>
          ))}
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
            <span className="wrapper-label absolute left-[57.6%] top-[8%] -translate-x-1/2 whitespace-nowrap rounded-lg bg-milk px-2.5 py-1.5 font-display text-[.8rem] leading-none text-ink sm:text-sm">Cut here to open</span>
          </button>
        )}

        {/* The line to cut along, and the scissors that do it */}
        <div className="wrapper-tools pointer-events-none absolute inset-x-0 z-[7] h-0" style={{ top: pct(CUT) }} aria-hidden>
          <span className="wrapper-line absolute inset-x-0 -top-px border-t-[2.5px] border-dashed border-milk" />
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

        {stage === "open" && (
          <p className="jelly slab slab-sm absolute bottom-[97%] left-[62%] z-[6] whitespace-nowrap px-3.5 py-2.5 font-display text-lg leading-none after:absolute after:-bottom-2 after:left-5 after:border-x-8 after:border-t-[10px] after:border-x-transparent after:border-t-milk sm:text-xl" aria-hidden>
            Hi, I&apos;m {p.character.name}!
          </p>
        )}
      </div>
    </div>
  );
}

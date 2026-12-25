"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { crinkle } from "@/lib/crinkle";
import { products, type Product } from "@/data/products";

// The jagged line the wrapper tears along, about a tenth of the way down the pack
const teeth = Array.from({ length: 21 }, (_, i) => `${i * 5}% ${i % 2 ? 11.4 : 9.8}%`);
const strip = `polygon(0 0, 100% 0, ${[...teeth].reverse().join(", ")})`;
const body = `polygon(${teeth.join(", ")}, 100% 100%, 0 100%)`;

const PACK = "(min-width: 1024px) 440px, 70vw";

type Props = { product: Product; open: boolean; setOpen: (open: boolean) => void; landing: boolean };

/** A pack you can tear open, by tapping the top or by pulling across it. A different character is inside each flavour. */
export default function Wrapper({ product: p, open, setOpen, landing }: Props) {
  const [pull, setPull] = useState<number | null>(null);
  const start = useRef(0);
  const width = useRef(1);
  const dragged = useRef(false);
  const torn = open ? 1 : (pull ?? 0);
  const ease = pull === null ? "transition-[transform,opacity] duration-500 ease-out" : "";

  const tear = () => {
    crinkle();
    setOpen(true);
  };
  const release = () => {
    if (pull !== null && pull > 0.35) tear();
    setPull(null);
  };

  return (
    <div className="tear relative aspect-[730/1000] w-full">
      <div className={`absolute inset-0 origin-bottom transition-transform duration-500 ease-out ${open ? "" : "scale-[1.3]"}`}>
        <span className="absolute inset-x-[2%] -bottom-[2.5%] h-[7%] rounded-[50%] bg-ink/35 blur-md" aria-hidden />

        <div
          className={`absolute inset-x-[-4%] top-[10%] transition-[transform,visibility] duration-500 ${open ? "translate-y-[-70%] ease-[cubic-bezier(.2,1.3,.4,1)]" : "invisible"}`}
        >
          <Image src={p.character.image} alt={open ? `${p.character.name}, a smiling chocolate bar, popping out of the ${p.name} wrapper` : ""} width={900} height={1042} sizes="(min-width: 1024px) 360px, 60vw" className="h-auto w-full" loading="eager" />
        </div>

        {/* All three packs stay loaded, so changing flavour never waits for a picture */}
        {products.map((f) => (
          <div key={f.id} className={`absolute inset-0 ${f.id === p.id ? (landing ? "land" : "") : "invisible"}`}>
            <Image src={f.packagingInner} alt={`${f.name} Bubble Bites bar, ${f.weight}`} width={730} height={1000} sizes={PACK} style={{ clipPath: body }} className="absolute inset-0 h-full w-full" priority={f.id === "orange"} loading={f.id === "orange" ? undefined : "eager"} />
            <Image
              src={f.packagingInner}
              alt=""
              width={730}
              height={1000}
              sizes={PACK}
              loading="eager"
              className={`absolute inset-0 h-full w-full origin-[100%_10%] ${ease}`}
              style={{ clipPath: strip, transform: `translate(${torn * 22}%, ${torn * -7}%) rotate(${torn * 42}deg)`, opacity: open ? 0 : 1 }}
            />
          </div>
        ))}

        {!open && (
          <button
            type="button"
            aria-label={`Tear open the ${p.name} wrapper`}
            className="group absolute inset-x-[-3%] top-[-3%] h-[17%] cursor-grab touch-pan-y select-none rounded-xl active:cursor-grabbing"
            onPointerDown={(e) => {
              start.current = e.clientX;
              width.current = e.currentTarget.getBoundingClientRect().width;
              dragged.current = false;
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
              const by = (e.clientX - start.current) / width.current;
              if (by > 0.03) dragged.current = true;
              setPull(Math.min(1, Math.max(0, by)));
            }}
            onPointerUp={release}
            onPointerCancel={() => setPull(null)}
            onClick={() => !dragged.current && tear()}
          >
            <span className={`absolute left-0 top-[72%] flex -translate-x-[38%] items-center gap-1.5 whitespace-nowrap rounded-lg bg-sun px-3 py-2 font-display text-base leading-none text-ink shadow-[0_3px_0_#b98f00] transition-opacity max-sm:top-[12%] max-sm:-translate-x-[22%] sm:text-lg ${pull ? "opacity-0" : ""}`}>
              Tear here
              <svg viewBox="0 0 20 12" className="h-3 w-5 fill-none stroke-current transition-transform group-hover:translate-x-1" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M1.5 6h16M13 1.5 17.5 6 13 10.5" /></svg>
            </span>
          </button>
        )}
      </div>
    </div>
  );
}

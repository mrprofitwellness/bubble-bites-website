"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { products } from "@/data/products";

// Where each ingredient lands around the pack: left, top, size (all % of the stage) and tilt
const burst = [
  [0, 4, 15, -18],
  [30, -3, 11, 14],
  [51, 5, 13, -10],
  [90, 22, 14, 20],
  [92, 62, 11, -16],
];

const SLIDE_MS = 3500;

const motionQuery = "(prefers-reduced-motion: reduce)";
function onMotionChange(listener: () => void) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", listener);
  return () => query.removeEventListener("change", listener);
}

export default function Hero() {
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState(false);
  const p = products[active];

  // Flavours change by themselves until the visitor picks one or presses pause.
  // Visitors who ask their device for less motion start paused.
  const lessMotion = useSyncExternalStore(onMotionChange, () => window.matchMedia(motionQuery).matches, () => false);
  const [choice, setChoice] = useState<boolean | null>(null);
  const playing = choice ?? !lessMotion;
  const section = useRef<HTMLElement>(null);
  const hovering = useRef(false);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      const offScreen = (section.current?.getBoundingClientRect().bottom ?? 0) < 100;
      if (hovering.current || document.hidden || offScreen) return;
      setPicked(true);
      setActive((i) => (i + 1) % products.length);
    }, SLIDE_MS);
    return () => clearInterval(timer);
  }, [playing]);

  return (
    <section ref={section} id="home" className="section-hero relative overflow-hidden transition-colors duration-500" style={{ backgroundColor: p.world }}>
      <span className="bubble bob max-xl:hidden left-[4%] top-[22%] size-12" aria-hidden />
      <span className="bubble bob max-xl:hidden left-[46%] top-[15%] size-20 [animation-delay:-2s]" aria-hidden />
      <span className="bubble bob max-xl:hidden right-[5%] top-[26%] size-9 [animation-delay:-3s]" aria-hidden />
      <span className="bubble bob max-xl:hidden bottom-[16%] left-[40%] size-7 [animation-delay:-1s]" aria-hidden />

      <div className="relative mx-auto grid max-w-6xl items-center gap-x-8 gap-y-12 lg:min-h-[44rem] lg:grid-cols-[1.1fr_1fr]">
        <div>
          <h1 className="text-[clamp(2.9rem,8.2vw,5.6rem)] font-bold leading-[.95] tracking-[-.02em]">
            <span className="enter block">All the chocolate.</span> <span className="enter block [animation-delay:90ms]">None of the sugar.</span>
          </h1>
          <p className="enter mt-6 max-w-md text-lg [animation-delay:180ms] leading-relaxed sm:text-xl">
            Bubble Bites are little 13g sugar-free chocolate bars for kids, made for lunchboxes, park days and anyone who always asks for one more.
          </p>
          <div className="enter mt-8 flex gap-3 sm:gap-4 [animation-delay:260ms]">
            <a href="#contact" className="clay clay-sm clay-press clay-btn whitespace-nowrap max-sm:flex-1 max-sm:!px-3 max-sm:!text-base [--c:var(--sun)]">Build your box</a>
            <a href="#flavors" className="clay clay-sm clay-press clay-btn whitespace-nowrap max-sm:flex-1 max-sm:!px-3 max-sm:!text-base">Meet the flavours</a>
          </div>
        </div>

        <div>
          <div
            className="relative mx-auto aspect-square max-w-[30rem] [container-type:inline-size]"
            onPointerEnter={(e) => { hovering.current = e.pointerType === "mouse"; }}
            onPointerLeave={() => { hovering.current = false; }}
          >
            <div className="clay absolute inset-x-[4%] bottom-[2%] h-[24%] !rounded-[50%]" style={{ "--c": p.clay } as React.CSSProperties} aria-hidden />
            {burst.map(([left, top, size, tilt], i) => (
              <Image
                key={`${p.id}-${i}`}
                src={p.clayImage}
                alt=""
                width={400}
                height={400}
                sizes="80px"
                className={`absolute h-auto ${picked ? "pop" : ""}`}
                style={{ left: `${left}%`, top: `${top}%`, width: `${size}%`, rotate: `${tilt}deg`, "--fx": `${60 - left}cqw`, "--fy": `${50 - top}cqw`, animationDelay: `${i * 40}ms` } as React.CSSProperties}
              />
            ))}
            <div key={`hop-${p.id}`} className={`absolute bottom-[11%] left-[-3%] w-[60%] ${picked ? "hop" : ""}`}>
              <Image
                src="/images/clay/mascot.webp"
                alt="The Bubble Bites mascot, a smiling chocolate bar, waving both hands"
                width={900}
                height={1042}
                sizes="(min-width: 1024px) 290px, 55vw"
                className="bob h-auto w-full [--tilt:-3deg]"
                priority
              />
            </div>
            {/* All three packs stay loaded, so a change never flashes an empty space */}
            {products.map((f, i) => (
              <div key={f.id} className={`absolute bottom-[9%] right-[3%] w-[47%] ${i !== active ? "invisible" : picked ? "jelly" : ""}`}>
                <Image
                  src={f.packagingInner}
                  alt={`${f.name} Bubble Bites bar, ${f.weight}`}
                  width={730}
                  height={1000}
                  sizes="(min-width: 1024px) 230px, 45vw"
                  className="h-auto w-full rotate-6 drop-shadow-[0_18px_18px_rgb(27_47_99/.35)]"
                  priority={i === 0}
                  loading={i === 0 ? undefined : "eager"}
                />
              </div>
            ))}
            <p className="clay clay-sm absolute bottom-[3%] right-[-2%] grid aspect-square w-[23%] -rotate-12 place-content-center !rounded-full text-center font-display font-bold leading-none [--c:var(--sun)]">
              <span className="text-[8cqw]">0g</span>
              <span className="text-[4cqw]">sugar</span>
            </p>
          </div>

          <div role="group" aria-label="Pick a flavour to preview" className="mt-6 grid grid-cols-3 gap-3 sm:gap-4">
            {products.map((f, i) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={i === active}
                onClick={() => {
                  setActive(i);
                  setPicked(true);
                  setChoice(false);
                }}
                className="clay clay-sm clay-press flex flex-col items-center gap-1 px-1 py-3 font-display text-[.8125rem] font-semibold leading-tight sm:text-base"
                style={{ "--c": f.clay } as React.CSSProperties}
              >
                <Image src={f.clayImage} alt="" width={400} height={400} sizes="80px" className="size-12 sm:size-14" />
                {f.name}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setChoice(!playing)}
            className="mx-auto mt-3 flex min-h-11 items-center gap-2 rounded-full px-4 font-display font-medium"
          >
            <svg viewBox="0 0 16 16" className="size-4 fill-current" aria-hidden>
              <path d={playing ? "M3 2h4v12H3zM9 2h4v12H9z" : "M4 2l10 6-10 6z"} />
            </svg>
            {playing ? "Pause flavours" : "Play flavours"}
          </button>
        </div>
      </div>

      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-[var(--wave)] w-full" aria-hidden>
        <path fill="var(--sky-pale)" d="M0 90V46C120 4 250 4 370 40s240 44 370 8S980 0 1100 30s230 48 340 8v52Z" />
      </svg>
    </section>
  );
}

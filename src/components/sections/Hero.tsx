"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";
import { useFound } from "@/components/play/useFound";
import Wrapper, { type Stage } from "./Wrapper";

const SLIDE_MS = 3500;

const motionQuery = "(prefers-reduced-motion: reduce)";
function onMotionChange(listener: () => void) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", listener);
  return () => query.removeEventListener("change", listener);
}

export default function Hero() {
  const [active, setActive] = useState(0);
  const [moved, setMoved] = useState(false);
  const [stage, setStage] = useState<Stage>("shut");
  const open = stage !== "shut";
  const p = products[active];
  const { found, find } = useFound();

  // Flavours change by themselves until the visitor picks one, cuts the wrapper or presses pause.
  // Visitors who ask their device for less motion start paused.
  const lessMotion = useSyncExternalStore(onMotionChange, () => window.matchMedia(motionQuery).matches, () => false);
  const [choice, setChoice] = useState<boolean | null>(null);
  const playing = choice ?? !lessMotion;
  const section = useRef<HTMLElement>(null);
  const hovering = useRef(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      const offScreen = (section.current?.getBoundingClientRect().bottom ?? 0) < 100;
      if (hovering.current || document.hidden || offScreen) return;
      setMoved(true);
      setActive((i) => (i + 1) % products.length);
    }, SLIDE_MS);
    return () => clearInterval(timer);
  }, [playing]);

  const cut = () => {
    setStage("opening");
    // The cut button goes away once the pack is open, so keyboard focus moves to the close button
    toggle.current?.focus({ preventScroll: true });
  };
  const landed = () => {
    setStage("open");
    find(p.id);
  };

  return (
    <section ref={section} id="home" className="relative isolate overflow-clip transition-colors duration-500" style={{ backgroundColor: p.bottom }}>
      {/* Top half of the wrapper. On phones it ends behind the pack, on larger screens at a fixed height. */}
      <div className="absolute inset-x-0 top-0 -z-10 h-[62%] transition-colors duration-500 max-lg:hidden" style={{ backgroundColor: p.top }} aria-hidden />

      <div className="edge grid pt-24 lg:h-[clamp(44rem,100svh,58rem)] lg:grid-cols-[1.12fr_1fr_auto] lg:grid-rows-[62%_38%] lg:gap-x-10 lg:pt-0">
        <h1 className="relative self-end pb-2 text-[clamp(3.4rem,13vw,6.5rem)] sm:max-lg:text-[11vw] lg:text-[min(7.4vw,9.2svh,7.6rem)] leading-[.9] text-milk max-lg:pt-6 lg:pb-10">
          <span className="enter block">All the chocolate.</span> <span className="enter block [animation-delay:80ms]">None of the sugar.</span>{" "}
          <span className="enter mt-4 block text-2xl leading-tight [animation-delay:120ms] sm:text-3xl lg:text-2xl">Bubble Bites sugar-free chocolate bars for kids</span>
          <span className="absolute -inset-x-[50vw] -top-24 bottom-0 -z-10 transition-colors duration-500 lg:hidden" style={{ backgroundColor: p.top }} aria-hidden />
        </h1>

        <div className="relative flex items-end justify-center lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:pb-[9%]">
          <span className="absolute -inset-x-[50vw] top-0 -z-10 h-[62%] transition-colors duration-500 lg:hidden" style={{ backgroundColor: p.top }} aria-hidden />
          <div
            className="relative w-[min(52vw,15rem)] max-lg:mb-6 max-lg:mt-[min(38vw,11rem)] lg:w-[min(21vw,20rem)]"
            onPointerEnter={(e) => { hovering.current = e.pointerType === "mouse"; }}
            onPointerLeave={() => { hovering.current = false; }}
          >
            <Wrapper product={p} packs={products} stage={stage} onStart={() => setChoice(false)} onCut={cut} onLanded={landed} landing={moved} />
            <Image key={`l-${p.id}`} src={p.photo} alt="" width={640} height={640} sizes="200px" className={`food absolute -bottom-[7%] -left-[46%] h-auto w-[56%] ${moved ? "jelly" : ""}`} loading="eager" />
            <Image key={`r-${p.id}`} src="/images/real/cocoa.webp" alt="" width={640} height={640} sizes="160px" className={`food absolute -bottom-[6%] -right-[42%] h-auto w-[50%] ${moved ? "jelly" : ""}`} loading="eager" />
          </div>
        </div>

        <div className="enter relative pb-10 pt-4 [animation-delay:160ms] max-lg:row-start-4 lg:row-start-2 lg:pt-8">
          <p className="max-w-md text-lg font-medium leading-relaxed sm:text-xl">
            Bubble Bites are little 13g sugar-free chocolate bars for kids, made for lunchboxes, park days and anyone who always asks for one more.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <a href="#flavors" className="slab slab-sm press btn max-sm:flex-1 [--c:var(--sun)]">Pick your bars</a>
            <a href="#nutrition" className="slab slab-sm press btn max-sm:flex-1">Read the label</a>
          </div>
        </div>

        <div className="relative max-lg:row-start-3 max-lg:py-4 lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:self-center lg:pt-20">
          <div role="group" aria-label="Pick a flavour to preview" className="grid grid-cols-3 gap-3 lg:grid-cols-1 lg:gap-4">
            {products.map((f, i) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={i === active}
                onClick={() => {
                  setActive(i);
                  setMoved(true);
                  setChoice(false);
                  setStage("shut");
                }}
                className="slab slab-sm press flex flex-col items-center gap-2 px-2 pb-3 pt-3 font-display text-base leading-tight outline-offset-4 lg:w-36 lg:text-lg aria-pressed:[--c:var(--sun)]"
              >
                {found.includes(f.id) ? (
                  <Image src={f.character.image} alt={`${f.character.name} found.`} width={900} height={1042} sizes="80px" className="jelly h-[4.1rem] w-auto lg:h-[5.45rem]" />
                ) : (
                  <Image src={f.packagingInner} alt="" width={730} height={1000} sizes="72px" className="h-auto w-12 lg:w-16" loading="eager" />
                )}
                {f.name}
              </button>
            ))}
          </div>
          <p role="status" className="mt-4 text-center font-display text-lg leading-tight empty:hidden lg:max-w-36">
            {stage === "open" && (found.length === products.length ? <>You found all three! <Link href="/make-a-wrapper" className="underline underline-offset-4">Make your own wrapper</Link></> : `It's ${p.character.name}! ${found.length} of ${products.length} found`)}
          </p>
          <div className="mt-2 flex justify-center lg:flex-col">
            <button ref={toggle} type="button" onClick={() => (open ? setStage("shut") : setChoice(!playing))} className="flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-3 font-semibold lg:w-36">
              <svg viewBox="0 0 16 16" className="size-3.5 fill-current" aria-hidden>
                <path d={open ? "M3 3l10 10M13 3 3 13" : playing ? "M3 2h4v12H3zM9 2h4v12H9z" : "M4 2l10 6-10 6z"} className={open ? "stroke-current [stroke-width:3]" : ""} />
              </svg>
              {open ? "Close wrapper" : playing ? "Pause" : "Play"}
              {!open && <span className="sr-only"> changing flavours</span>}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

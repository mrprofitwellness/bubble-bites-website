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

      {/* A poster: the pack stands in the middle, the headline runs past it on both sides */}
      <div className="edge grid pt-24 [--w:clamp(8.25rem,(100svh-21rem)*.48,min(52vw,18rem))] flat:[--w:clamp(8.25rem,(100svh-6rem)*.48,26vw)] lg:[--w:min(23vw,38svh,20rem)] flat:grid-cols-[1.25fr_1fr] flat:grid-rows-[auto_auto_1fr] flat:gap-x-8 flat:pt-20 lg:[--h:clamp(42rem,100svh,60rem)] lg:h-[var(--h)] lg:grid-cols-[1fr_minmax(0,24rem)_1fr] lg:grid-rows-[62%_38%] lg:gap-x-6 xl:grid-cols-[1fr_minmax(0,29rem)_1fr] xl:gap-x-8 lg:pt-0">
        <h1 className="relative text-[11vw] leading-[.95] text-milk max-lg:pt-2 max-lg:text-center flat:flex flat:h-[calc(var(--w)*1.253)] flat:flex-col flat:justify-end flat:pb-5 flat:pt-0 flat:text-left flat:text-[5.4vw] lg:col-span-3 lg:col-start-1 lg:row-start-1 lg:grid lg:grid-cols-subgrid lg:self-end lg:pb-12 lg:text-[min(5.8vw,11svh,5.4rem)]">
          <span className="enter block">
            All the <span className="lg:whitespace-nowrap">chocolate.</span>
            <span className="mt-5 block text-xl leading-tight max-lg:hidden xl:text-2xl" aria-hidden>Bubble Bites sugar-free chocolate bars for kids</span>
          </span>{" "}
          <span className="enter block [animation-delay:80ms] lg:col-start-3">None of <span className="lg:block lg:whitespace-nowrap">the sugar.</span></span>{" "}
          <span className="enter mt-2 block text-balance text-[clamp(1.25rem,5.4vw,1.9rem)] leading-tight [animation-delay:120ms] flat:text-lg lg:sr-only">Bubble Bites sugar-free chocolate bars for kids</span>
          <span className="absolute -inset-x-[50vw] -top-24 -bottom-px -z-10 transition-colors duration-500 lg:hidden" style={{ backgroundColor: p.top }} aria-hidden />
        </h1>

        <div className="relative flex items-end justify-center flat:col-start-2 flat:row-span-3 flat:row-start-1 flat:items-start lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:pb-[calc(var(--h)*.38-var(--w)*.787)]">
          <span className="absolute -inset-x-[50vw] top-0 bottom-[calc(1.25rem+var(--w)*.787)] -z-10 transition-colors duration-500 flat:hidden lg:hidden" style={{ backgroundColor: p.top }} aria-hidden />
          <div
            className="relative w-[var(--w)] max-lg:mb-5 max-lg:mt-[calc(var(--w)*.68)] max-[359px]:mt-[calc(var(--w)*.68+.75rem)]! flat:mt-[calc(var(--w)*.67)]"
            onPointerEnter={(e) => { hovering.current = e.pointerType === "mouse"; }}
            onPointerLeave={() => { hovering.current = false; }}
          >
            <span className={`rays ${open ? "rays-burst" : ""} absolute left-1/2 top-[38%] -z-[5] -ml-[190%] -mt-[190%] aspect-square w-[380%]`} aria-hidden />
            <Image key={`r-${p.id}`} src="/images/real/cocoa.webp" alt="" width={640} height={640} sizes="160px" className={`food absolute -bottom-[6%] -right-[40%] h-auto w-[48%] lg:-right-[27%] lg:w-[42%] ${open ? "opacity-0" : "z-[1]"} transition-opacity duration-500 ${moved ? "jelly" : ""}`} loading="eager" />
            <Wrapper product={p} packs={products} stage={stage} onStart={() => setChoice(false)} onCut={cut} onLanded={landed} landing={moved} />
            <Image key={`l-${p.id}`} src={p.photo} alt="" width={640} height={640} sizes="200px" className={`food pointer-events-none absolute -bottom-[7%] -left-[44%] h-auto w-[54%] lg:-left-[30%] lg:w-[46%] ${open ? "-z-[1]" : ""} ${moved ? "jelly" : ""}`} loading="eager" />
          </div>
        </div>

        {/* On upright phones this box is taken apart: the buttons sit right under the pack, the flavour picker next, the words last */}
        <div className="enter relative pb-10 pt-4 [animation-delay:160ms] max-lg:contents flat:block flat:col-start-1 flat:row-start-3 lg:col-start-1 lg:row-start-2 lg:pt-8">
          <p className="max-w-md text-lg font-medium leading-relaxed max-lg:row-start-5 max-lg:pb-10 max-lg:pt-4 flat:p-0 lg:max-w-[20rem] lg:max-xl:text-base">
            Bubble Bites are little 13g sugar-free chocolate bars for kids, made for lunchboxes, park days and the walk home from school.
          </p>
          <div className="mt-6 flex flex-wrap gap-4 max-lg:row-start-3 max-lg:mt-0 max-lg:pt-3 flat:mt-6 flat:pt-0 lg:gap-3 lg:max-xl:mt-5 lg:max-xl:gap-2 lg:max-xl:[&>a]:px-3 lg:max-xl:[&>a]:text-base xl:[&>a]:px-5">
            <a href="#flavors" className="slab slab-sm press btn max-sm:flex-1 [--c:var(--sun)]">Pick your bars</a>
            <a href="#nutrition" className="slab slab-sm press btn max-sm:flex-1">Read the label</a>
          </div>
        </div>

        <div className="relative max-lg:row-start-4 max-lg:pb-2 max-lg:pt-6 flat:col-start-1 flat:row-start-2 lg:col-start-3 lg:row-start-2 lg:pt-8">
          <div role="group" aria-label="Pick a flavour to preview" className="grid grid-cols-3 gap-3 lg:max-xl:gap-2">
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
                className="slab slab-sm press flex flex-col items-center gap-2 px-2 pb-3 pt-3 font-display text-base leading-tight lg:max-xl:px-1 lg:max-xl:text-sm outline-offset-4 xl:text-lg aria-pressed:[--c:var(--sun)] aria-pressed:[translate:none]! aria-pressed:shadow-[0_5px_0_var(--edge)]!"
              >
                {found.includes(f.id) ? (
                  <Image src={f.character.image} alt={`${f.character.name} found.`} width={900} height={1042} sizes="80px" className="jelly h-[4.1rem] w-auto " />
                ) : (
                  <Image src={f.packagingInner} alt="" width={730} height={1000} sizes="72px" className="h-auto w-12" loading="eager" />
                )}
                {f.name}
              </button>
            ))}
          </div>
          <p role="status" className="mt-4 text-center font-display text-lg leading-tight lg:mt-3 lg:text-base empty:hidden">
            {stage === "open" && (found.length === products.length ? <>You found all three! <Link href="/make-a-wrapper" className="underline underline-offset-4">Make a wrapper</Link></> : `It's ${p.character.name}! ${found.length} of ${products.length} found`)}
          </p>
          <div className="mt-3 flex justify-center">
            <button ref={toggle} type="button" onClick={() => (open ? setStage("shut") : setChoice(!playing))} className="flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg border-2 border-ink px-4 font-display text-lg">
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

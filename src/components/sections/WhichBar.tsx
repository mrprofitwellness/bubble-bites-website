"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { products, type Product } from "@/data/products";

type Id = Product["id"];

const questions: { ask: string; answers: [Id, string][] }[] = [
  { ask: "The bell rings for break. What do you do?", answers: [["orange", "Run. Obviously."], ["hazelnut", "Find my best friend"], ["dark-chocolate", "Follow my secret plan"]] },
  { ask: "Pick a superpower", answers: [["dark-chocolate", "Seeing in the dark"], ["orange", "Making anyone laugh"], ["hazelnut", "Talking to squirrels"]] },
  { ask: "What is your room like?", answers: [["hazelnut", "Mostly blankets"], ["dark-chocolate", "That is classified"], ["orange", "Loud"]] },
  { ask: "Last one. Pick a hat", answers: [["orange", "Half an orange"], ["dark-chocolate", "No hat. A cape."], ["hazelnut", "A woolly one"]] },
];

/** The flavour picked most often. If two are level, the later answer decides. */
function winner(picks: Id[]) {
  const count = (id: Id) => picks.filter((p) => p === id).length;
  return [...picks].reverse().reduce((best, id) => (count(id) > count(best) ? id : best));
}

export default function WhichBar() {
  const [picks, setPicks] = useState<Id[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);
  const question = questions[picks.length];
  const result = question ? null : products.find((p) => p.id === winner(picks))!;

  const go = (next: Id[]) => {
    setPicks(next);
    // The button that was pressed is gone, so keyboard and screen-reader users continue at the new heading
    requestAnimationFrame(() => heading.current?.focus({ preventScroll: true }));
  };

  return (
    <section className="band crimp [--c:var(--leaf)]">
      <div className="mx-auto grid max-w-7xl items-center gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <h2 className="title" data-reveal>Which bar are you?</h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed sm:text-xl">Four very serious questions. One of these three is you.</p>
          <div className="mt-6 flex max-w-lg" data-reveal-each="pop">
            {products.map((p) => (
              <div key={p.id} className="lively -mx-[3%] w-[38%]">
                <Image src={p.character.image} alt={`${p.character.name}, the ${p.name} character`} width={900} height={1042} sizes="(min-width: 640px) 200px, 38vw" className="toy food h-auto w-full" />
              </div>
            ))}
          </div>
        </div>

        <div className="slab relative isolate flex min-h-[25rem] flex-col overflow-hidden p-5 sm:min-h-[31rem] sm:p-9">
          {question ? (
            <div key={picks.length} className="enter flex flex-1 flex-col">
              <p className="font-semibold text-ink-soft">Question {picks.length + 1} of {questions.length}</p>
              <h3 ref={heading} tabIndex={-1} className="mt-2 text-3xl leading-tight outline-none sm:text-5xl">{question.ask}</h3>
              <div className="mt-auto grid gap-4 pt-8">
                {question.answers.map(([id, text], i) => (
                  <button key={id} type="button" onClick={() => go([...picks, id])} className="slab slab-sm press btn !min-h-16 !justify-start !whitespace-normal text-left sm:!text-2xl" style={{ "--c": ["var(--sky)", "var(--leaf)", "#ffa46e"][i] } as React.CSSProperties}>
                    {text}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            result && (
              <div className="enter grid flex-1 items-center gap-4 sm:grid-cols-[1fr_1fr]">
                <span className="absolute inset-0 -z-10" style={{ background: `linear-gradient(${result.top} 56%, ${result.bottom} 0)` }} aria-hidden />
                <Image src={result.character.image} alt="" width={900} height={1042} sizes="320px" className="food jelly mx-auto h-auto w-52 sm:order-2 sm:w-full sm:max-w-80" />
                <div className="slab slab-sm p-5 sm:p-6">
                  <h3 ref={heading} tabIndex={-1} className="text-4xl leading-none outline-none sm:text-5xl">You&apos;re {result.character.name}!</h3>
                  <p className="mt-3 text-lg leading-relaxed">{result.character.about}</p>
                  <Link href={`/flavours/${result.id}`} className="slab slab-sm press btn mt-5 w-full [--c:var(--sun)]">Meet {result.name}</Link>
                  <button type="button" onClick={() => go([])} className="mt-3 min-h-11 w-full font-bold underline underline-offset-4">Try again</button>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}

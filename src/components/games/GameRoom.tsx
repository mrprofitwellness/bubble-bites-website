"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import BubblePop from "./BubblePop";
import ChocoCatch from "./ChocoCatch";
import CountToTen from "./CountToTen";
import SnackMatch from "./SnackMatch";

const games = [
  { id: "pop", name: "Bubble Pop", hint: "Quick fingers", image: "orange", slab: "var(--sky)", Game: BubblePop },
  { id: "match", name: "Snack Match", hint: "Sharp memory", image: "lunchbox", slab: "var(--leaf)", Game: SnackMatch },
  { id: "catch", name: "Choco Catch", hint: "Fast feet", image: "chocolate", slab: "var(--sun)", Game: ChocoCatch },
  { id: "count", name: "Count to 10", hint: "Super focus", image: "mascot-point", slab: "#ffa46e", Game: CountToTen },
];

export default function GameRoom() {
  const [active, setActive] = useState(0);
  const panel = useRef<HTMLElement>(null);
  const { name, slab, Game } = games[active];

  return (
    <div className="mx-auto max-w-5xl">
      <div role="group" aria-label="Pick a game" className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-6">
        {games.map((g, i) => (
          <button
            key={g.id}
            type="button"
            aria-pressed={i === active}
            onClick={() => {
              setActive(i);
              panel.current?.scrollIntoView({ block: "start" });
            }}
            className="slab slab-sm press flex flex-col items-center px-2 py-4 text-center font-display"
            style={{ "--c": g.slab } as React.CSSProperties}
          >
            <Image src={`/images/real/${g.image}.webp`} alt="" width={400} height={400} sizes="128px" className="size-20 object-contain sm:size-32" />
            <span className="mt-1 text-lg font-bold leading-tight sm:text-2xl lg:text-3xl">{g.name}</span>
            <span className="text-base max-sm:hidden">{g.hint}</span>
          </button>
        ))}
      </div>

      <section ref={panel} aria-label={name} className="slab mt-6 scroll-mt-24 p-4 sm:p-8" style={{ "--c": slab } as React.CSSProperties}>
        <h2 className="mb-2 text-center text-3xl sm:mb-4 font-bold sm:text-5xl">{name}</h2>
        <Game />
      </section>
    </div>
  );
}

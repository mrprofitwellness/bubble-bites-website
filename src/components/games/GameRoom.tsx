"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import BubblePop from "./BubblePop";
import ChocoCatch from "./ChocoCatch";
import CountToTen from "./CountToTen";
import SnackMatch from "./SnackMatch";

const games = [
  { id: "pop", name: "Bubble Pop", hint: "Quick fingers", image: "orange", clay: "var(--sky)", Game: BubblePop },
  { id: "match", name: "Snack Match", hint: "Sharp memory", image: "lunchbox", clay: "var(--leaf)", Game: SnackMatch },
  { id: "catch", name: "Choco Catch", hint: "Fast feet", image: "chocolate", clay: "var(--sun)", Game: ChocoCatch },
  { id: "count", name: "Count to 10", hint: "Super focus", image: "mascot-point", clay: "#F9A851", Game: CountToTen },
];

export default function GameRoom() {
  const [active, setActive] = useState(0);
  const panel = useRef<HTMLElement>(null);
  const { name, clay, Game } = games[active];

  return (
    <div className="mx-auto max-w-4xl">
      <div role="group" aria-label="Pick a game" className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
        {games.map((g, i) => (
          <button
            key={g.id}
            type="button"
            aria-pressed={i === active}
            onClick={() => {
              setActive(i);
              panel.current?.scrollIntoView({ block: "start" });
            }}
            className="clay clay-sm clay-press flex flex-col items-center px-2 py-4 text-center font-display"
            style={{ "--c": g.clay } as React.CSSProperties}
          >
            <Image src={`/images/clay/${g.image}.webp`} alt="" width={400} height={400} sizes="96px" className="size-16 object-contain sm:size-24" />
            <span className="mt-1 text-lg font-bold leading-tight sm:text-2xl">{g.name}</span>
            <span className="text-base max-sm:hidden">{g.hint}</span>
          </button>
        ))}
      </div>

      <section ref={panel} aria-label={name} className="clay mt-8 scroll-mt-24 p-4 sm:p-8" style={{ "--c": clay } as React.CSSProperties}>
        <h2 className="mb-2 text-center text-3xl sm:mb-4 font-bold sm:text-5xl">{name}</h2>
        <Game />
      </section>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Cover, { Scores } from "./Cover";
import { shuffle } from "./shuffle";
import { useBest } from "./useBest";

const pictures = [
  ["orange", "Orange"], ["hazelnut", "Hazelnut"], ["chocolate", "Chocolate"], ["shake", "Milkshake"], ["banana", "Banana"], ["ball", "Cricket ball"],
  ["bag", "School bag"], ["book", "Books"], ["lunchbox", "Lunchbox"], ["shankhpushpi", "Flower"], ["cocoa", "Cocoa pod"],
] as const;
const PAIRS = 6;

export default function SnackMatch() {
  // Empty until the first game starts, so the server and the browser draw the same thing
  const [cards, setCards] = useState<(typeof pictures)[number][]>([]);
  const [open, setOpen] = useState<number[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [turns, setTurns] = useState(0);
  const [best, saveBest] = useBest("match", true);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const done = matched.length === PAIRS;

  useEffect(() => () => clearTimeout(timer.current), []);

  function start() {
    clearTimeout(timer.current);
    const chosen = shuffle(pictures).slice(0, PAIRS);
    setCards(shuffle([...chosen, ...chosen]));
    setOpen([]);
    setMatched([]);
    setTurns(0);
  }

  function flip(i: number) {
    if (open.includes(i) || matched.includes(cards[i][0])) return;
    // Two cards already showing: a quick tap closes them and opens the new one
    if (open.length !== 1) {
      clearTimeout(timer.current);
      setOpen([i]);
      return;
    }
    const first = open[0];
    setTurns(turns + 1);
    if (cards[first][0] === cards[i][0]) {
      setOpen([]);
      setMatched([...matched, cards[i][0]]);
      if (matched.length + 1 === PAIRS) saveBest(turns + 1);
      return;
    }
    setOpen([first, i]);
    timer.current = setTimeout(() => setOpen([]), 1000);
  }

  return (
    <div>
      <Scores items={[["Turns", turns], ["Pairs", `${matched.length}/${PAIRS}`], ["Best", best || "–"]]} />
      <div className="clay-dent relative min-h-[28rem] p-3 [--c:var(--leaf)] sm:p-6">
        <div className="mx-auto grid max-w-2xl grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4">
          {cards.map(([image, name], i) => {
            const found = matched.includes(image);
            const up = found || open.includes(i);
            return (
              <button
                key={i}
                type="button"
                onClick={() => flip(i)}
                aria-label={`Card ${i + 1}: ${up ? name : "face down"}${found ? ", matched" : ""}`}
                className={`clay clay-sm clay-press grid aspect-square place-items-center ${found ? "[--c:var(--sun)]" : up ? "" : "[--c:var(--sky)]"}`}
              >
                {up ? (
                  <Image src={`/images/clay/${image}.webp`} alt="" width={400} height={400} sizes="120px" className="jelly h-auto w-3/4" />
                ) : (
                  <span aria-hidden className="font-display text-4xl font-bold sm:text-5xl">?</span>
                )}
              </button>
            );
          })}
        </div>
        {cards.length === 0 && <Cover image="/images/clay/mascot-point.webp" title="Find the pairs" text="Flip two cards at a time. Remember where everything is and match all six pairs." button="Deal the cards" onStart={start} />}
        {done && <Cover image="/images/clay/mascot.webp" title="All matched!" text={`You did it in ${turns} turns. ${turns <= best ? "That's your best so far." : `Your best is ${best}.`}`} button="Play again" onStart={start} />}
      </div>
    </div>
  );
}

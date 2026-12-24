"use client";

import { useEffect, useRef, useState } from "react";
import Cover, { Scores } from "./Cover";
import { shuffle } from "./shuffle";
import { useBest } from "./useBest";

const CHANCES = 5;
// The only time the numbers are shown: once, at the start of a game
const LOOK_MS = 2000;
const ROWS = [[0, 1, 2], [3, 4, 5, 6], [7, 8, 9]];

type Phase = "ready" | "look" | "play" | "miss" | "won" | "lost";

export default function CountToTen() {
  const [phase, setPhase] = useState<Phase>("ready");
  const [tiles, setTiles] = useState<number[]>([]);
  const [found, setFound] = useState(0);
  const [chances, setChances] = useState(CHANCES);
  const [wrong, setWrong] = useState(-1);
  const [best, saveBest] = useBest("count");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  function start() {
    clearTimeout(timer.current);
    setTiles(shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));
    setFound(0);
    setChances(CHANCES);
    setWrong(-1);
    setPhase("look");
    timer.current = setTimeout(() => setPhase("play"), LOOK_MS);
  }

  function open(i: number) {
    if (phase !== "play" || tiles[i] <= found) return;
    if (tiles[i] === found + 1) {
      setFound(found + 1);
      if (found + 1 === tiles.length) {
        saveBest(chances);
        setPhase("won");
      }
      return;
    }
    // Wrong number: show it for a moment, then go back to 1 with the tiles in the same places
    setWrong(i);
    setChances(chances - 1);
    setPhase("miss");
    timer.current = setTimeout(() => {
      if (chances === 1) {
        setPhase("lost");
        return;
      }
      setWrong(-1);
      setFound(0);
      setPhase("play");
    }, 1400);
  }

  const message = {
    ready: "",
    look: "Quick, look!",
    play: `Find number ${found + 1}`,
    miss: `Oops, that's ${tiles[wrong]}. ${chances > 0 ? "Back to 1." : ""}`,
    won: "",
    lost: "",
  }[phase];

  return (
    <div>
      <Scores items={[["Found", `${found}/10`], ["Chances", chances], ["Best", best ? `${best}/${CHANCES}` : "–"]]} />
      <div className="clay-dent relative min-h-[24rem] p-3 [--c:#F9A851] sm:min-h-[28rem] sm:p-6">
        <p aria-live="polite" className="flex min-h-12 items-center justify-center font-display text-2xl font-bold sm:text-3xl">{message}</p>
        {tiles.length > 0 && (
          <div className="mx-auto mt-2 max-w-lg space-y-3 sm:space-y-4">
            {ROWS.map((row) => (
              <div key={row[0]} className="flex justify-center gap-3 sm:gap-4">
                {row.map((i) => {
                  const n = tiles[i];
                  const right = n <= found && phase !== "look";
                  const up = right || phase === "look" || i === wrong;
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => open(i)}
                      aria-label={`Tile ${i + 1}: ${up ? n : "face down"}`}
                      className={`clay clay-sm clay-press grid aspect-square w-[22%] place-items-center font-display text-3xl font-bold tabular-nums sm:text-5xl ${right ? "[--c:var(--leaf)]" : i === wrong ? "[--c:#FF9C8F]" : up ? "" : "[--c:var(--sky)]"}`}
                    >
                      <span key={up ? "up" : "down"} className={up ? "jelly" : ""}>{up ? n : "?"}</span>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        )}
        {phase === "ready" && <Cover image="/images/clay/mascot-point.webp" title="Can you count to 10?" text="You get one 2-second look. Then open the numbers in order from 1 to 10. One mistake and it's back to 1. You have 5 chances." button="I'm ready" onStart={start} />}
        {phase === "won" && <Cover image="/images/clay/mascot.webp" title="You win!" text={chances === CHANCES ? "1 to 10 without a single mistake. Brilliant!" : `You made it to 10 with ${chances} ${chances === 1 ? "chance" : "chances"} left.`} button="Play again" onStart={start} />}
        {phase === "lost" && <Cover image="/images/clay/sugar.webp" title="Out of chances" text="You didn't make it to 10 this time. Shake it off and have another go." button="Try again" onStart={start} />}
      </div>
    </div>
  );
}

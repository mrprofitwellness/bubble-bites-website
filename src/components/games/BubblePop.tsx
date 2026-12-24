"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Cover, { Scores } from "./Cover";
import { useBest } from "./useBest";

const SECONDS = 30;
const treats = ["orange", "hazelnut", "chocolate", "banana", "cocoa"];

type Bubble = { id: number; x: number; y: number; size: number; time: number; image: string; points: number };

export default function BubblePop() {
  const [phase, setPhase] = useState<"ready" | "play" | "done">("ready");
  const [left, setLeft] = useState(SECONDS);
  const [score, setScore] = useState(0);
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const [best, saveBest] = useBest("pop");
  const points = useRef(0);
  const popped = useRef(new Set<number>());

  function start() {
    points.current = 0;
    popped.current.clear();
    setScore(0);
    setLeft(SECONDS);
    setBubbles([]);
    setPhase("play");
  }

  useEffect(() => {
    if (phase !== "play") return;
    let id = 0;
    let remaining = SECONDS;
    const spawn = setInterval(() => {
      if (document.hidden) return;
      const special = Math.random() < 0.1;
      const size = special ? 84 : 72 + Math.random() * 34;
      const bubble = {
        id: id++,
        x: Math.random(),
        y: Math.random(),
        size,
        time: 3.4 + Math.random() * 1.8,
        image: special ? "mascot" : treats[Math.floor(Math.random() * treats.length)],
        points: special ? 5 : 1,
      };
      setBubbles((b) => [...b, bubble]);
    }, 520);
    const clock = setInterval(() => {
      if (document.hidden) return;
      remaining -= 1;
      setLeft(remaining);
      if (remaining > 0) return;
      saveBest(points.current);
      setBubbles([]);
      setPhase("done");
    }, 1000);
    return () => {
      clearInterval(spawn);
      clearInterval(clock);
    };
    // saveBest only touches module storage, so a stale copy is safe
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  function remove(id: number) {
    setBubbles((all) => all.filter((b) => b.id !== id));
  }

  function pop(b: Bubble) {
    if (popped.current.has(b.id)) return;
    popped.current.add(b.id);
    points.current += b.points;
    setScore(points.current);
    remove(b.id);
  }

  return (
    <div>
      <Scores items={[["Score", score], ["Time", left], ["Best", best || "–"]]} />
      <div className="clay-dent relative h-[24rem] sm:h-[28rem] overflow-hidden [--c:var(--sky-soft)] [touch-action:manipulation]">
        {bubbles.map((b) => (
          <button
            key={b.id}
            type="button"
            aria-label={b.points > 1 ? "Pop the mascot bubble, 5 points" : "Pop a bubble"}
            onPointerDown={() => pop(b)}
            onClick={() => pop(b)}
            onAnimationEnd={() => remove(b.id)}
            className="rise absolute grid cursor-pointer place-items-center rounded-full"
            style={{ width: b.size, height: b.size, left: `calc(${b.x} * (100% - ${b.size}px))`, "--y": `${b.y * 70 + 5}%`, animationDuration: `${b.time}s` } as React.CSSProperties}
          >
            <Image src={`/images/clay/${b.image}.webp`} alt="" width={400} height={400} sizes="80px" draggable={false} className="h-[58%] w-auto" />
            <span className="bubble inset-0" />
          </button>
        ))}
        {phase === "ready" && <Cover image="/images/clay/mascot.webp" title="Ready to pop?" text="Tap as many bubbles as you can in 30 seconds. The mascot bubble is worth 5." button="Start popping" onStart={start} />}
        {phase === "done" && <Cover image="/images/clay/mascot-point.webp" title={`${score} points!`} text={score > 0 && score >= best ? "That's your best score so far." : `Your best is ${best}. One more go?`} button="Play again" onStart={start} />}
      </div>
    </div>
  );
}

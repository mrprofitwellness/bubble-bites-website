"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Cover, { Scores } from "./Cover";
import { useBest } from "./useBest";

const treats = ["chocolate", "orange", "hazelnut"];
const LIVES = 3;

// Positions are fractions of the play area: x is the centre of a thing, y runs from 0 (top) to 1 (floor)
type Item = { id: number; x: number; y: number; image: string };
type View = { items: Item[]; x: number; score: number; lives: number };
const fresh = (): View => ({ items: [], x: 0.5, score: 0, lives: LIVES });

export default function ChocoCatch() {
  const [phase, setPhase] = useState<"ready" | "play" | "done">("ready");
  const [view, setView] = useState<View>(fresh);
  const [best, saveBest] = useBest("catch");
  const stage = useRef<HTMLDivElement>(null);
  const target = useRef(0.5);
  const push = useRef(0);

  function start() {
    target.current = 0.5;
    push.current = 0;
    setView(fresh());
    setPhase("play");
  }

  useEffect(() => {
    if (phase !== "play") return;
    let game = fresh();
    let id = 0;
    let wait = 0.4;
    let time = 0;
    let last = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      // A long gap means the tab was hidden, so never jump more than a twentieth of a second
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      time += dt;
      target.current = Math.min(0.92, Math.max(0.08, target.current + push.current * dt * 0.9));
      const x = game.x + (target.current - game.x) * Math.min(1, dt * 14);
      const speed = 0.3 + Math.min(time, 90) * 0.005;

      wait -= dt;
      let items = game.items;
      if (wait <= 0) {
        wait = Math.max(0.45, 1 - time * 0.008);
        const sugar = Math.random() < 0.28;
        items = [...items, { id: id++, x: 0.08 + Math.random() * 0.84, y: -0.1, image: sugar ? "sugar" : treats[Math.floor(Math.random() * treats.length)] }];
      }

      let { score, lives } = game;
      const width = stage.current?.clientWidth ?? 600;
      const reach = Math.min(0.18, 70 / width);
      items = items
        .map((it) => ({ ...it, y: it.y + speed * dt }))
        .filter((it) => {
          if (it.y > 0.68 && it.y < 0.9 && Math.abs(it.x - x) < reach) {
            if (it.image === "sugar") lives -= 1;
            else score += 1;
            return false;
          }
          return it.y < 1.1;
        });

      game = { items, x, score, lives };
      setView(game);
      if (lives <= 0) {
        saveBest(score);
        setPhase("done");
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    const onKey = (e: KeyboardEvent) => {
      const way = e.key === "ArrowLeft" ? -1 : e.key === "ArrowRight" ? 1 : 0;
      if (!way) return;
      e.preventDefault();
      if (e.type === "keydown") push.current = way;
      else if (push.current === way) push.current = 0;
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("keyup", onKey);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("keyup", onKey);
    };
    // saveBest only touches module storage, so a stale copy is safe
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  function follow(e: React.PointerEvent<HTMLDivElement>) {
    const box = e.currentTarget.getBoundingClientRect();
    target.current = Math.min(0.92, Math.max(0.08, (e.clientX - box.left) / box.width));
  }

  const steer = (way: number) => { push.current = way; };

  return (
    <div>
      <Scores items={[["Score", view.score], ["Lives", view.lives], ["Best", best || "–"]]} />
      <div ref={stage} onPointerMove={follow} onPointerDown={follow} className="clay-dent relative h-[24rem] sm:h-[28rem] select-none overflow-hidden [--c:#FFE98A] [touch-action:pan-y]">
        {view.items.map((it) => (
          <Image key={it.id} src={`/images/clay/${it.image}.webp`} alt="" width={400} height={400} sizes="64px" draggable={false} className="absolute -ml-7 size-14" style={{ left: `${it.x * 100}%`, top: `${it.y * 100}%` }} />
        ))}
        <Image src="/images/clay/mascot.webp" alt="" width={900} height={1042} sizes="112px" draggable={false} className="absolute bottom-1 -ml-14 h-auto w-28" style={{ left: `${view.x * 100}%` }} />
        {phase === "ready" && <Cover image="/images/clay/mascot.webp" title="Catch the chocolate" text="Slide the mascot left and right. Catch the treats and dodge the grumpy sugar cubes. Three cubes and it's over." button="Start catching" onStart={start} />}
        {phase === "done" && <Cover image="/images/clay/sugar.webp" title={`${view.score} caught!`} text={view.score > 0 && view.score >= best ? "That's your best so far." : `Sugar got you this time. Your best is ${best}.`} button="Play again" onStart={start} />}
      </div>
      <div className="mt-4 grid grid-cols-2 gap-4">
        <HoldButton way={-1} onHold={steer}>Left</HoldButton>
        <HoldButton way={1} onHold={steer}>Right</HoldButton>
      </div>
    </div>
  );
}

/** Steers while it is held down */
function HoldButton({ way, onHold, children }: { way: number; onHold: (way: number) => void; children: string }) {
  const stop = () => onHold(0);
  return (
    <button type="button" onPointerDown={() => onHold(way)} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop} className="clay clay-sm clay-press clay-btn select-none [--c:var(--sky)] [-webkit-touch-callout:none]">
      {children}
    </button>
  );
}

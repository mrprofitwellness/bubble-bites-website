"use client";

import { useSyncExternalStore } from "react";

const listeners = new Set<() => void>();
const memory: Record<string, number> = {};

function read(key: string) {
  if (!(key in memory)) {
    try {
      memory[key] = Math.max(0, Math.floor(Number(localStorage.getItem(key))) || 0);
    } catch {
      memory[key] = 0;
    }
  }
  return memory[key];
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

/** Best score, kept only in this browser. 0 means no score yet. */
export function useBest(game: string, lowerWins = false) {
  const key = `bubble-bites-best-${game}`;
  const best = useSyncExternalStore(subscribe, () => read(key), () => 0);
  const save = (score: number) => {
    const old = read(key);
    if (score <= 0 || (old > 0 && (lowerWins ? score >= old : score <= old))) return;
    memory[key] = score;
    try {
      localStorage.setItem(key, String(score));
    } catch {
      // Storage is blocked: the best score lasts for this visit
    }
    listeners.forEach((l) => l());
  };
  return [best, save] as const;
}

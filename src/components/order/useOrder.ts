"use client";

import { useSyncExternalStore } from "react";
import { products, type Product } from "@/data/products";

type Id = Product["id"];
type Counts = Record<Id, number>;

const KEY = "bubble-bites-box";
const empty = Object.fromEntries(products.map((p) => [p.id, 0])) as Counts;
const clamp = (n: unknown) => Math.min(99, Math.max(0, Math.floor(Number(n)) || 0));

let counts = empty;
let loaded = false;
const listeners = new Set<() => void>();

/** The box lives in the browser, so it survives page changes and reloads. */
function read(): Counts {
  if (!loaded) {
    loaded = true;
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? "{}");
      counts = Object.fromEntries(products.map((p) => [p.id, clamp(saved?.[p.id])])) as Counts;
    } catch {
      // Storage is blocked or holds something unreadable: start with an empty box
    }
  }
  return counts;
}

function save(next: Counts) {
  counts = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(counts));
  } catch {
    // The box still works for this visit
  }
  listeners.forEach((l) => l());
}

const change = (id: Id, by: number) => save({ ...read(), [id]: clamp(read()[id] + by) });
/** Put the same number of every flavour in the box */
const fill = (each: number) => save(Object.fromEntries(products.map((p) => [p.id, clamp(each)])) as Counts);

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

export function useOrder() {
  const current = useSyncExternalStore(subscribe, read, () => empty);
  return { counts: current, total: Object.values(current).reduce((a, b) => a + b, 0), change, fill };
}

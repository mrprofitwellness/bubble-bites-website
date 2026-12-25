"use client";

import { useSyncExternalStore } from "react";
import { products, type Product } from "@/data/products";

type Id = Product["id"];

const KEY = "bubble-bites-found";
const none: Id[] = [];
let found = none;
let loaded = false;
const listeners = new Set<() => void>();

function read(): Id[] {
  if (!loaded) {
    loaded = true;
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
      if (Array.isArray(saved)) found = products.map((p) => p.id).filter((id) => saved.includes(id));
    } catch {
      // Storage is blocked or unreadable: start again
    }
  }
  return found;
}

function find(id: Id) {
  if (read().includes(id)) return;
  found = [...found, id];
  try {
    localStorage.setItem(KEY, JSON.stringify(found));
  } catch {
    // Still counts for this visit
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

/** The characters this visitor has found by tearing wrappers. Kept only in their browser. */
export function useFound() {
  return { found: useSyncExternalStore(subscribe, read, () => none), find };
}

"use client";

import Link from "next/link";
import type { Product } from "@/data/products";
import { useOrder } from "./useOrder";

export default function AddToBox({ product }: { product: Pick<Product, "id" | "name"> }) {
  const { counts, change } = useOrder();
  const n = counts[product.id];

  return (
    <div className="mt-4 w-full">
      <button type="button" onClick={() => change(product.id, 1)} aria-label={`Add ${product.name} to my box`} className="slab slab-sm press btn w-full [--c:var(--sun)]">
        {n > 0 ? "Add another" : "Add to my box"}
        {n > 0 && (
          <span key={n} className="jelly grid h-8 min-w-8 place-items-center rounded-md bg-milk px-2 text-base tabular-nums">{n}</span>
        )}
      </button>
      {n > 0 && (
        <Link href="/#contact" className="mt-3 flex min-h-11 items-center justify-center font-bold underline underline-offset-4">Go to my box</Link>
      )}
      <p aria-live="polite" className="sr-only">{n > 0 && `${n} ${product.name} in your box`}</p>
    </div>
  );
}

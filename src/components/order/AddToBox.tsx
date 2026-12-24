"use client";

import type { Product } from "@/data/products";
import { useOrder } from "./useOrder";

export default function AddToBox({ product }: { product: Pick<Product, "id" | "name"> }) {
  const { counts, change } = useOrder();
  const n = counts[product.id];

  return (
    <div className="mt-4 w-full">
      <button type="button" onClick={() => change(product.id, 1)} aria-label={`Add ${product.name} to my box`} className="clay clay-sm clay-press clay-btn w-full">
        {n > 0 ? "Add another" : "Add to my box"}
        {n > 0 && (
          <span key={n} className="jelly grid h-8 min-w-8 place-items-center rounded-full bg-sun px-2 text-base tabular-nums">{n}</span>
        )}
      </button>
      <p aria-live="polite" className="sr-only">{n > 0 && `${n} ${product.name} in your box`}</p>
    </div>
  );
}

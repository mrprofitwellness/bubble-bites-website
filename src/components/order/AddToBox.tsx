"use client";

import Link from "next/link";
import type { Product } from "@/data/products";
import { flyToBox } from "./toBox";
import { useOrder } from "./useOrder";

/** `children`: another link to sit beside "Go to my box", so the first tap does not push the page down */
export default function AddToBox({ product, children }: { product: Pick<Product, "id" | "name">; children?: React.ReactNode }) {
  const { counts, change } = useOrder();
  const n = counts[product.id];

  return (
    <div className="mt-4 w-full">
      <button type="button" onClick={(e) => {
          change(product.id, 1);
          flyToBox(e.currentTarget);
        }} aria-label={`Add ${product.name} to my box`} className="slab slab-sm press btn w-full [--c:var(--sun)]">
        {n > 0 ? "Add another" : "Add to my box"}
        {n > 0 && (
          <span key={n} className="jelly grid h-8 min-w-8 place-items-center rounded-md bg-milk px-2 text-base tabular-nums">{n}</span>
        )}
      </button>
      {(n > 0 || children) && (
        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-6 whitespace-nowrap font-bold underline underline-offset-4 *:flex *:min-h-11 *:items-center">
          {children}
          {n > 0 && <Link href="/#contact">Go to my box</Link>}
        </div>
      )}
      <p aria-live="polite" className="sr-only">{n > 0 && `${n} ${product.name} in your box`}</p>
    </div>
  );
}

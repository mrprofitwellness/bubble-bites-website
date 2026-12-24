"use client";

import Link from "next/link";
import type { Product } from "@/data/products";
import { useOrder } from "./useOrder";

export default function AddToBox({ product }: { product: Pick<Product, "id" | "name"> }) {
  const { counts, change } = useOrder();
  const n = counts[product.id];

  return (
    <div className="mt-4 flex w-full flex-col items-center gap-1">
      <button
        type="button"
        onClick={() => change(product.id, 1)}
        aria-label={`Add ${product.name} to my box`}
        className="clay clay-sm clay-press clay-btn w-full"
      >
        Add to my box
      </button>
      <p aria-live="polite" className="flex min-h-11 items-center">
        {n > 0 && (
          <Link href="/#contact" className="flex min-h-11 items-center font-bold underline underline-offset-4">
            {n} in your box. See box
          </Link>
        )}
      </p>
    </div>
  );
}

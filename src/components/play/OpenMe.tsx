"use client";

import { useRef, useState } from "react";
import Wrapper, { type Stage } from "@/components/sections/Wrapper";
import { products, type Product } from "@/data/products";
import { useFound } from "./useFound";

/** One pack to cut open, with a button to close it again */
export default function OpenMe({ id }: { id: Product["id"] }) {
  const p = products.find((x) => x.id === id)!;
  const [stage, setStage] = useState<Stage>("shut");
  const close = useRef<HTMLButtonElement>(null);
  const { find } = useFound();

  return (
    <>
      <Wrapper
        product={p}
        packs={[p]}
        stage={stage}
        onCut={() => {
          setStage("opening");
          // The cut button is gone now, so keyboard focus moves on
          requestAnimationFrame(() => close.current?.focus({ preventScroll: true }));
        }}
        onLanded={() => {
          setStage("open");
          find(id);
        }}
      />
      <button ref={close} type="button" onClick={() => setStage("shut")} className={`absolute left-1/2 top-[calc(100%+1.25rem)] min-h-11 -translate-x-1/2 whitespace-nowrap rounded-lg px-3 font-semibold ${stage === "shut" ? "invisible" : ""}`}>
        Close wrapper
      </button>
      <p role="status" className="sr-only">{stage === "open" && `It's ${p.character.name}!`}</p>
    </>
  );
}

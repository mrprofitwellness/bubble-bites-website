import Sign from "./Sign";

export default function Faq({ items, openFirst }: { items: { q: string; a: string }[]; openFirst?: boolean }) {
  return (
    <div data-reveal-each className="space-y-3">
      {items.map((f, i) => (
        <details key={f.q} open={openFirst && i === 0} className="slab slab-sm group px-5 sm:px-7">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-3 font-display text-xl leading-snug sm:text-2xl [&::-webkit-details-marker]:hidden">
            {f.q}
            <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-lg bg-sun"><Sign className="size-4 transition-transform duration-300 group-open:rotate-45" /></span>
          </summary>
          <p className="max-w-[36rem] pb-6 text-lg leading-relaxed">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export default function Faq({ items, openFirst }: { items: { q: string; a: string }[]; openFirst?: boolean }) {
  return (
    <div className="space-y-4">
      {items.map((f, i) => (
        <details key={f.q} open={openFirst && i === 0} className="clay clay-sm group px-5 sm:px-7">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-3 font-display text-lg font-semibold leading-snug sm:text-xl [&::-webkit-details-marker]:hidden">
            {f.q}
            <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-sun text-2xl leading-none transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className="max-w-prose pb-6 text-lg leading-relaxed">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

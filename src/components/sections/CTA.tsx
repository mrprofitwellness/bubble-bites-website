"use client";

import Image from "next/image";
import { brandInfo, products } from "@/data/products";
import Sign from "@/components/ui/Sign";
import { pop, wakeSound } from "@/lib/sounds";
import { useOrder } from "@/components/order/useOrder";

const TRAY = 12;
const mixes = [["One of each", 1], ["Two of each", 2], ["Fill the box", TRAY / products.length]] as const;

export default function CTA() {
  const { counts, total, change, fill } = useOrder();
  const bars = products.flatMap((p) => Array.from({ length: counts[p.id] }, (_, i) => ({ ...p, key: `${p.id}-${i}` })));
  // Keep the last space free for "+n" when the box holds more than the tray can show
  const shown = bars.length > TRAY ? bars.slice(0, TRAY - 1) : bars;

  const message = total
    ? `Hi Bubble Bites, I'd like to order:\n${products.filter((p) => counts[p.id]).map((p) => `- ${p.name}: ${counts[p.id]}`).join("\n")}\nTotal: ${total} ${total === 1 ? "bar" : "bars"}\n\nMy name:\nMy city and PIN code:`
    : "Hi Bubble Bites, I'd like to know more about your bars.";
  const mailto = `mailto:${brandInfo.email}?subject=${encodeURIComponent("Bubble Bites order")}&body=${encodeURIComponent(message)}`;

  return (
    <section id="contact" className="band crimp [--c:var(--sky)]">
      <div className="mx-auto grid max-w-7xl items-center gap-x-16 gap-y-6 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <h2 className="title">Build your box</h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed sm:text-xl">
            Pick your bars and send us the list. We&apos;ll reply with the price and delivery details. Under 18? Ask a grown-up to order for you.
          </p>

          <div role="group" aria-label="Ready-made mixes" className="mt-7 flex flex-wrap gap-3">
            {mixes.map(([label, each]) => (
              <button key={label} type="button" aria-pressed={products.every((p) => counts[p.id] === each)} onClick={() => { wakeSound(); pop(); fill(each); }} className="slab slab-sm press min-h-12 px-4 font-display text-lg leading-none aria-pressed:[--c:var(--sun)]">{label}</button>
            ))}
          </div>

          <ul className="mt-6 space-y-4">
            {products.map((p) => (
              <li key={p.id} className="slab slab-sm flex items-center gap-2 py-2.5 pl-3 pr-3 max-[350px]:gap-1 max-[350px]:px-2 sm:gap-3">
                <Image src={p.packagingInner} alt="" width={730} height={1000} sizes="44px" className="h-auto w-11" />
                <span className="flex-1 font-display text-lg font-semibold leading-tight">{p.name}</span>
                <button type="button" onClick={() => change(p.id, -1)} aria-disabled={counts[p.id] === 0} aria-label={`Remove one ${p.name}`} className="slab slab-sm press grid size-12 shrink-0 place-items-center !rounded-xl [--c:var(--sky-soft)] aria-disabled:opacity-50">
                  <Sign minus />
                </button>
                <span className="w-8 shrink-0 text-center max-[350px]:w-6 font-display text-2xl font-bold tabular-nums">{counts[p.id]}</span>
                <button type="button" onClick={() => { wakeSound(); pop(); change(p.id, 1); }} aria-label={`Add one ${p.name}`} className="slab slab-sm press grid size-12 shrink-0 place-items-center !rounded-xl font-display text-2xl font-bold [--c:var(--sun)]">
                  <Sign />
                </button>
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => fill(0)} disabled={!total} className="mt-3 min-h-11 font-bold underline underline-offset-4 disabled:invisible">Empty the box</button>
        </div>

        <div>
          {/* An open cardboard box, seen from above */}
          <div className="relative mx-3 mt-9 rounded-md border-[.75rem] border-[#c8965b] bg-[#8d5f33] p-3 shadow-[0_18px_24px_-8px_rgb(43_19_10/.45),inset_0_10px_24px_rgb(43_19_10/.45)] sm:border-[1rem] sm:p-5">
            <span className="absolute inset-x-[-.75rem] -top-11 h-8 bg-[#dcb07a] [clip-path:polygon(4%_0,96%_0,100%_100%,0_100%)] sm:inset-x-[-1rem] sm:-top-12" aria-hidden />
            <div className="grid grid-cols-4 gap-2 sm:gap-3 sm:grid-cols-6 lg:grid-cols-4" aria-hidden>
              {Array.from({ length: TRAY }, (_, i) => (
                <div key={i} className="grid aspect-[73/100] place-items-center rounded-lg bg-ink/25">
                  {shown[i] ? (
                    <Image key={shown[i].key} src={shown[i].packagingInner} alt="" width={730} height={1000} sizes="110px" className="jelly h-auto w-full" />
                  ) : (
                    i === TRAY - 1 && bars.length > TRAY && <span className="font-display text-3xl text-milk">+{bars.length - shown.length}</span>
                  )}
                </div>
              ))}
            </div>
            <p aria-live="polite" className="mt-4 text-balance text-center font-display text-xl text-milk sm:mt-5 sm:text-2xl">
              {total ? `${total} ${total === 1 ? "bar" : "bars"} in your box` : "Your box is empty. Tap + to fill it."}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3 sm:gap-4">
            {brandInfo.whatsapp && (
              <a href={`https://wa.me/${brandInfo.whatsapp}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className="slab slab-sm press btn flex-1 whitespace-nowrap [--c:var(--leaf)]">
                {total ? "Send on WhatsApp" : "WhatsApp us"}
              </a>
            )}
            <a href={mailto} className="slab slab-sm press btn flex-1 whitespace-nowrap [--c:var(--sun)]">
              {total ? "Email my order" : "Email us"}
            </a>
            <a href={`tel:${brandInfo.phone.replace(/\s/g, "")}`} className="slab slab-sm press btn flex-1 whitespace-nowrap">
              Call {brandInfo.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

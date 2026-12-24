"use client";

import Image from "next/image";
import { brandInfo, products } from "@/data/products";
import Sign from "@/components/ui/Sign";
import { useOrder } from "@/components/order/useOrder";

const TRAY = 12;
const clay = (c: string) => ({ "--c": c }) as React.CSSProperties;

export default function CTA() {
  const { counts, total, change } = useOrder();
  const bars = products.flatMap((p) => Array.from({ length: counts[p.id] }, (_, i) => ({ ...p, key: `${p.id}-${i}` })));
  // Keep the last space free for "+n" when the box holds more than the tray can show
  const shown = bars.length > TRAY ? bars.slice(0, TRAY - 1) : bars;

  const message = total
    ? `Hi Bubble Bites, I'd like to order:\n${products.filter((p) => counts[p.id]).map((p) => `- ${p.name}: ${counts[p.id]}`).join("\n")}\nTotal: ${total} ${total === 1 ? "bar" : "bars"}\n\nMy name:\nMy city and PIN code:`
    : "Hi Bubble Bites, I'd like to know more about your bars.";
  const mailto = `mailto:${brandInfo.email}?subject=${encodeURIComponent("Bubble Bites order")}&body=${encodeURIComponent(message)}`;

  return (
    <section id="contact" className="section !pb-[var(--gap)]">
      <div data-reveal className="clay mx-auto grid max-w-6xl items-center panel gap-12 [--c:var(--tang)] max-sm:!p-6 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <h2 className="title">Build your box</h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed sm:text-xl">
            Pick your bars and send us the list. We&apos;ll reply with the price and delivery details.
          </p>

          <ul className="mt-8 space-y-4">
            {products.map((p) => (
              <li key={p.id} className="clay clay-sm flex items-center gap-2 py-2 pl-4 pr-2 sm:gap-3 sm:pl-3" style={clay(p.clay)}>
                <Image src={p.clayImage} alt="" width={400} height={400} sizes="48px" className="size-12 max-sm:hidden" />
                <span className="flex-1 font-display text-lg font-semibold leading-tight">{p.name}</span>
                <button type="button" onClick={() => change(p.id, -1)} aria-disabled={counts[p.id] === 0} aria-label={`Remove one ${p.name}`} className="clay clay-sm clay-press grid size-12 shrink-0 place-items-center !rounded-full font-display text-2xl font-bold aria-disabled:opacity-60">
                  <Sign minus />
                </button>
                <span className="w-8 shrink-0 text-center font-display text-2xl font-bold tabular-nums">{counts[p.id]}</span>
                <button type="button" onClick={() => change(p.id, 1)} aria-label={`Add one ${p.name}`} className="clay clay-sm clay-press grid size-12 shrink-0 place-items-center !rounded-full font-display text-2xl font-bold [--c:var(--sun)]">
                  <Sign />
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="clay-dent p-4 [--c:#fbe3c4] sm:p-6">
            <div className="grid grid-cols-4 gap-2 sm:gap-3 sm:grid-cols-6 lg:grid-cols-4" aria-hidden>
              {Array.from({ length: TRAY }, (_, i) => (
                <div key={i} className="grid aspect-[73/100] place-items-center rounded-2xl bg-choc/10">
                  {shown[i] ? (
                    <Image key={shown[i].key} src={shown[i].packagingInner} alt="" width={730} height={1000} sizes="110px" className="jelly h-auto w-full" />
                  ) : (
                    i === TRAY - 1 && bars.length > TRAY && <span className="font-display text-2xl font-bold">+{bars.length - shown.length}</span>
                  )}
                </div>
              ))}
            </div>
            <p aria-live="polite" className="mt-4 text-balance text-center font-display text-lg font-semibold sm:mt-5 sm:text-xl">
              {total ? `${total} ${total === 1 ? "bar" : "bars"} in your box` : "Your box is empty. Tap + to fill it."}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3 sm:gap-4">
            {brandInfo.whatsapp && (
              <a href={`https://wa.me/${brandInfo.whatsapp}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className="clay clay-sm clay-press clay-btn flex-1 whitespace-nowrap [--c:var(--leaf)]">
                {total ? "Send on WhatsApp" : "WhatsApp us"}
              </a>
            )}
            <a href={mailto} className="clay clay-sm clay-press clay-btn flex-1 whitespace-nowrap [--c:var(--sun)]">
              {total ? "Email my order" : "Email us"}
            </a>
            <a href={`tel:${brandInfo.phone.replace(/\s/g, "")}`} className="clay clay-sm clay-press clay-btn flex-1 whitespace-nowrap">
              Call {brandInfo.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

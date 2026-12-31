"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useOrder } from "@/components/order/useOrder";

const links = [
  { label: "Flavours", href: "/#flavors", match: "/flavours" },
  { label: "Ingredients", href: "/ingredients", match: "/ingredients" },
  { label: "For parents", href: "/parents", match: "/parents" },
  { label: "Snack ideas", href: "/snack-ideas", match: "/snack-ideas" },
  { label: "Games", href: "/games", match: "/games" },
  { label: "Our story", href: "/our-story", match: "/our-story" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const path = usePathname();
  const { total } = useOrder();
  const box = total ? `My box (${total})` : "Build your box";

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-milk">
      {/* The bottom edge is cut like a wrapper. The clip removes a thin line, see .crimp in globals.css */}
      <span className="absolute inset-x-0 top-[calc(100%-1px)] h-[calc(var(--tooth)/2+2px)] [clip-path:inset(0_0_1px)] bg-[conic-gradient(from_-45deg_at_50%_calc(100%-2px),var(--milk)_90deg,transparent_0)] bg-[length:var(--tooth)_100%] bg-[position:50%_0] bg-repeat-x" aria-hidden />
      <nav aria-label="Main" className="relative edge py-2">
        <div className="flex items-center justify-between gap-2">
          <Link href="/" onClick={() => setOpen(false)} className="flex min-h-12 items-center">
            {/* Taller than the bar on purpose: the negative margin stops it stretching the bar.
                Keep it free of rotation and CSS filters, which blur it on standard-resolution screens. */}
            <Image src="/images/logos/logo-header.svg" alt="Bubble Bites home" width={676} height={364} className="relative z-10 -mb-8 -mt-1 h-auto w-28 max-sm:-mb-6 max-sm:-mt-3 sm:-mb-12 sm:w-40 lg:w-44" priority />
          </Link>

          <div className="hidden items-center lg:flex">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={path.startsWith(l.match) ? "page" : undefined}
                className="flex min-h-12 items-center rounded-lg px-3 font-display text-lg transition-colors hover:bg-ink/[.07] xl:px-4 aria-[current=page]:bg-ink/10"
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-1">
            <Link data-box href="/#contact" onClick={() => setOpen(false)} className="slab slab-sm press btn whitespace-nowrap !min-h-11 !px-4 !text-lg max-[359px]:!px-3 max-[359px]:!text-base [--c:var(--sun)]">
              <span key={total} className={total ? "jelly" : ""}>{box}</span>
            </Link>
            <button
              ref={toggle}
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="flex min-h-11 min-w-16 items-center justify-center rounded-lg border-2 border-ink px-2 font-display text-lg lg:hidden"
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        <div id="mobile-menu" hidden={!open} className="pb-4 pt-8 lg:hidden">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="flex min-h-12 items-center font-display text-2xl">
              {l.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}

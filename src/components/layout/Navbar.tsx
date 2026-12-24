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
    <header className="fixed inset-x-0 top-3 z-50 px-4 sm:top-5">
      <nav aria-label="Main" className="clay clay-sm mx-auto max-w-6xl py-2 pl-3 pr-2 sm:pl-5">
        <div className="flex items-center justify-between gap-2">
          <Link href="/" onClick={() => setOpen(false)} className="flex min-h-12 items-center">
            {/* Taller than the bar on purpose: the negative margin stops it stretching the bar.
                Keep it free of rotation and CSS filters, which blur it on standard-resolution screens. */}
            <Image src="/images/logos/logo-header.svg" alt="Bubble Bites home" width={676} height={364} className="-my-6 h-auto w-28 sm:w-44 lg:w-[12.5rem]" priority />
          </Link>

          <div className="hidden items-center lg:flex">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={path.startsWith(l.match) ? "page" : undefined}
                className="flex min-h-12 items-center rounded-full px-3 font-display font-medium transition-colors hover:bg-sky-soft xl:px-4 aria-[current=page]:bg-sky-soft"
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-1">
            <Link href="/#contact" onClick={() => setOpen(false)} className="clay clay-sm clay-press clay-btn whitespace-nowrap !min-h-12 !px-4 !text-base [--c:var(--sun)]">
              <span key={total} className={total ? "jelly" : ""}>{box}</span>
            </Link>
            <button
              ref={toggle}
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="flex min-h-12 min-w-16 items-center justify-center rounded-full px-2 font-display font-semibold lg:hidden"
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        <div id="mobile-menu" hidden={!open} className="pb-3 pr-3 lg:hidden">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="flex min-h-12 items-center font-display text-xl font-medium">
              {l.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}

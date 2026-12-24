import Image from "next/image";
import type { Metadata } from "next";
import { brandInfo, products } from "@/data/products";

export const metadata: Metadata = {
  title: "Links | Bubble Bites",
  description: "All Bubble Bites links in one place. Flavours, nutrition and contact.",
  alternates: { canonical: "https://bubblebiteskids.com/links" },
};

const links = [
  { label: "Build your box", href: "/#contact", clay: "var(--sun)" },
  { label: "Meet the flavours", href: "/#flavors", clay: "var(--milk)" },
  { label: "What goes into a bar", href: "/ingredients", clay: "var(--leaf)" },
  { label: "Snack ideas", href: "/snack-ideas", clay: "#F9A851" },
  { label: "Play games", href: "/games", clay: "var(--sky-soft)" },
  { label: "Questions from parents", href: "/parents", clay: "#E9BE97" },
  { label: "Our story", href: "/our-story", clay: "var(--sky)" },
  { label: "Email us", href: `mailto:${brandInfo.email}`, clay: "var(--milk)" },
  { label: "Call us", href: `tel:${brandInfo.phone.replace(/\s/g, "")}`, clay: "var(--milk)" },
];

export default function LinksPage() {
  return (
    <main className="flex min-h-dvh flex-col items-center bg-sky-soft px-5 py-10">
      <Image src="/images/clay/mascot.webp" alt="" width={900} height={1042} sizes="144px" className="h-auto w-36" priority />
      <h1 className="mt-3 text-4xl font-bold">Bubble Bites</h1>
      <p className="mt-2 max-w-xs text-center text-lg">Sugar-free chocolate bars for kids. Snack smart. Play hard.</p>

      <ul className="mt-8 flex w-full max-w-sm flex-col gap-4">
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href} className="clay clay-sm clay-press clay-btn !flex" style={{ "--c": l.clay } as React.CSSProperties}>{l.label}</a>
          </li>
        ))}
      </ul>

      <div className="mt-10 flex gap-3">
        {products.map((p) => (
          <Image key={p.id} src={p.packagingInner} alt={`${p.name} bar`} width={730} height={1000} sizes="80px" className="h-auto w-20" />
        ))}
      </div>
      <p className="mt-8 text-center text-sm">A brand by {brandInfo.parentCompany}. Made in India.</p>
    </main>
  );
}

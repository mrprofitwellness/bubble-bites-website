import Image from "next/image";
import type { Metadata } from "next";
import { brandInfo, products } from "@/data/products";

export const metadata: Metadata = {
  title: "Links | Bubble Bites",
  description: "All Bubble Bites links in one place. Flavours, nutrition and contact.",
  robots: { index: false, follow: true }, // for social bios; the home page should be the one in search
  alternates: { canonical: "https://bubblebiteskids.com/links" },
};

const links = [
  { label: "Build your box", href: "/#contact", slab: "var(--sun)" },
  { label: "Meet the flavours", href: "/#flavors", slab: "var(--milk)" },
  { label: "What goes into a bar", href: "/ingredients", slab: "var(--leaf)" },
  { label: "Snack ideas", href: "/snack-ideas", slab: "#ffa46e" },
  { label: "Play games", href: "/games", slab: "var(--sky-soft)" },
  { label: "Questions from parents", href: "/parents", slab: "var(--sun)" },
  { label: "Our story", href: "/our-story", slab: "var(--sky)" },
  { label: "Email us", href: `mailto:${brandInfo.email}`, slab: "var(--milk)" },
  { label: "Call us", href: `tel:${brandInfo.phone.replace(/\s/g, "")}`, slab: "var(--milk)" },
];

export default function LinksPage() {
  return (
    <main className="flex min-h-dvh flex-col items-center bg-caramel px-5 py-10">
      <Image src="/images/real/mascot.webp" alt="" width={900} height={1042} sizes="144px" className="h-auto w-36" priority />
      <h1 className="mt-3 text-4xl font-bold">Bubble Bites</h1>
      <p className="mt-2 max-w-xs text-center text-lg">Sugar-free chocolate bars for kids. Snack smart. Play hard.</p>

      <ul className="mt-8 flex w-full max-w-sm flex-col gap-4">
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href} className="slab slab-sm press btn !flex" style={{ "--c": l.slab } as React.CSSProperties}>{l.label}</a>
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

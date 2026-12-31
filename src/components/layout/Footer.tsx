import Image from "next/image";
import Link from "next/link";
import { brandInfo, products } from "@/data/products";

const link = "flex min-h-11 items-center underline-offset-4 hover:underline";

const columns = [
  { title: "Bars", links: [...products.map((p) => ({ label: p.name, href: `/flavours/${p.id}` })), { label: "Build your box", href: "/#contact" }] },
  { title: "Fun stuff", links: [{ label: "Games", href: "/games" }, { label: "Make a wrapper", href: "/make-a-wrapper" }, { label: "Snack ideas", href: "/snack-ideas" }, { label: "Our story", href: "/our-story" }] },
  { title: "Good to know", links: [{ label: "Ingredients", href: "/ingredients" }, { label: "Nutrition facts", href: "/#nutrition" }, { label: "For parents", href: "/parents" }, { label: "Sugar-free guide", href: "/sugar-free-chocolate-for-kids" }, { label: "Privacy", href: "/privacy" }] },
];

export default function Footer() {
  return (
    <footer className="band crimp on-dark !pb-10 [--c:var(--choc)] text-milk">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4 lg:grid-cols-[1.5fr_1fr_1fr_1fr_auto]">
        <div className="max-lg:col-span-full">
          <Image src="/images/logos/logo-full.webp" alt="Bubble Bites" width={1200} height={668} sizes="224px" className="h-auto w-56" />
          <p className="mt-5 max-w-xs leading-relaxed">{brandInfo.description}</p>
        </div>
        {columns.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h2 className="font-display mb-1.5 text-xl font-bold leading-none text-sun">{c.title}</h2>
            {c.links.map((l) => (
              <Link key={l.href} href={l.href} className={link}>{l.label}</Link>
            ))}
          </nav>
        ))}
        <div>
          <h2 className="font-display mb-1.5 text-xl font-bold leading-none text-sun">Say hello</h2>
          <a href={`mailto:${brandInfo.email}`} className={link}><span className="lg:hidden">Email us</span><span className="max-lg:hidden">{brandInfo.email}</span></a>
          <a href={`tel:${brandInfo.phone.replace(/\s/g, "")}`} className={link}>{brandInfo.phone}</a>
          <a href={brandInfo.parentUrl} target="_blank" rel="noopener" className={link}>{brandInfo.parentCompany}</a>
        </div>
      </div>
      <p className="mx-auto mt-12 max-w-7xl border-t border-milk/20 pt-6 text-sm leading-relaxed">
        © {new Date().getFullYear()} Bubble Bites, a brand by {brandInfo.parentCompany}. Made in India. FSSAI Lic. No. {brandInfo.fssai}
      </p>
    </footer>
  );
}

import Image from "next/image";
import Link from "next/link";
import Nutrition from "@/components/sections/Nutrition";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import { ingredientGroups, sources } from "@/data/content";
import { breadcrumb, seo } from "@/lib/seo";

export const metadata = seo({
  title: "Bubble Bites Ingredients & Nutrition, Fully Explained",
  description: "Every ingredient in a Bubble Bites sugar-free chocolate bar, in plain words: cocoa, maltitol, Shankhpushpi and Brahmi, plus the full nutrition table.",
  path: "/ingredients",
});

export default function IngredientsPage() {
  return (
    <>
      <JsonLd data={breadcrumb("Ingredients", "/ingredients")} />
      <PageHero title="What goes into a bar, and why" about="Bubble Bites ingredients and nutrition" intro="A 13g bar doesn't have room for much. Here is what we put in it, in words you don't need a chemistry degree for." image="/images/real/shankhpushpi.webp" top="var(--teal)" bottom="var(--caramel)" />

      <section className="section">
        <div className="mx-auto max-w-7xl space-y-6" data-reveal-each>
          {ingredientGroups.map((g) => (
            <div key={g.title} className="slab panel lively grid items-center gap-6 md:grid-cols-[10rem_1fr] md:gap-10 lg:grid-cols-[14rem_1fr] lg:gap-12" style={{ "--c": g.slab } as React.CSSProperties}>
              <Image src={g.image} alt="" width={400} height={400} sizes="224px" className="toy food mx-auto size-44 lg:size-56" />
              <div>
                <h2 className="title-sm">{g.title}</h2>
                <dl className={`mt-5 grid gap-x-8 gap-y-6 lg:grid-cols-2 ${g.items.length === 3 ? "lg:grid-cols-3" : ""}`}>
                  {g.items.map((item) => (
                    <div key={item.name}>
                      <dt className="font-display text-2xl leading-tight">{item.name}</dt>
                      <dd className="mt-1 text-lg leading-relaxed">{item.text}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Nutrition />

      <section className="section !pb-[var(--gap)]">
        <div className="mx-auto max-w-7xl">
          <h2 className="title-sm">Where we checked our facts</h2>
          <ul className="mt-5 max-w-3xl space-y-2 text-lg">
            {sources.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center py-1 underline underline-offset-4">{s.label}</a>
              </li>
            ))}
          </ul>
          <Link href="/parents" className="slab slab-sm press btn mt-8 [--c:var(--sun)]">Questions parents ask</Link>
        </div>
      </section>
    </>
  );
}

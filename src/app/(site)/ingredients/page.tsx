import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nutrition from "@/components/sections/Nutrition";
import PageHero from "@/components/ui/PageHero";
import { ingredientGroups, sources } from "@/data/content";

export const metadata: Metadata = {
  title: "Ingredients",
  description: "What goes into a Bubble Bites bar and why: cocoa, maltitol, Shankhpushpi, Brahmi and more, in plain words.",
  alternates: { canonical: "/ingredients" },
};

export default function IngredientsPage() {
  return (
    <>
      <PageHero title="What goes into a bar, and why" intro="A 13g bar doesn't have room for much. Here is what we put in it, in words you don't need a chemistry degree for." image="/images/clay/shankhpushpi.webp" world="#DDEFB8" />

      <section className="px-5 pb-24 pt-10 sm:pb-36">
        <div className="mx-auto max-w-6xl space-y-8 sm:space-y-12">
          {ingredientGroups.map((g, i) => (
            <div key={g.title} className={`clay grid items-center gap-6 p-7 sm:p-12 md:grid-cols-[14rem_1fr] md:gap-12 ${i % 2 ? "lg:ml-24" : "lg:mr-24"}`} style={{ "--c": g.clay } as React.CSSProperties}>
              <Image src={g.image} alt="" width={400} height={400} sizes="224px" className="mx-auto size-40 md:size-56" />
              <div>
                <h2 className="text-4xl font-bold sm:text-5xl">{g.title}</h2>
                <dl className="mt-5 grid gap-6 sm:grid-cols-2">
                  {g.items.map((item) => (
                    <div key={item.name}>
                      <dt className="font-display text-2xl font-semibold">{item.name}</dt>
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

      <section className="relative px-5 pb-24 pt-32 sm:pt-52">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold sm:text-4xl">Where we checked our facts</h2>
          <ul className="mt-5 max-w-3xl text-lg">
            {sources.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center py-1 underline underline-offset-4">{s.label}</a>
              </li>
            ))}
          </ul>
          <Link href="/parents" className="clay clay-sm clay-press clay-btn mt-8 [--c:var(--sun)]">Questions parents ask</Link>
        </div>
      </section>
    </>
  );
}

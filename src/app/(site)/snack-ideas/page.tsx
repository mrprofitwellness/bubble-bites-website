import type { Metadata } from "next";
import Image from "next/image";
import CTA from "@/components/sections/CTA";
import PageHero from "@/components/ui/PageHero";
import { ideas } from "@/data/content";

export const metadata: Metadata = {
  title: "Snack ideas",
  description: "Quick things to make with a Bubble Bites bar: a choco-crumble shake, banana boats, an orange sunrise bowl and a no-melt lunchbox.",
  alternates: { canonical: "/snack-ideas" },
};

export default function SnackIdeasPage() {
  return (
    <>
      <PageHero title="Small bar, big ideas" intro="Four things to make with one bar. Kids can do most of it. Grown-ups handle the blender and the knife." image="/images/clay/shake.webp" world="#FFE98A" />
      <section className="px-5 pb-28 pt-10">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
          {ideas.map((r, i) => (
            <article key={r.title} className={`clay p-7 sm:p-10 ${i % 2 ? "md:translate-y-14" : ""}`} style={{ "--c": r.clay } as React.CSSProperties}>
              <Image src={r.image} alt="" width={400} height={400} sizes="192px" className="mx-auto size-48" />
              <h2 className="mt-6 text-3xl font-bold sm:text-4xl">{r.title}</h2>
              <p className="mt-1 font-display text-lg font-medium">{r.time}. Best with {r.flavour === "Any flavour" ? "any flavour" : r.flavour}.</p>
              <h3 className="mt-6 text-xl font-semibold">You need</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-lg">
                {r.need.map((n) => <li key={n}>{n}</li>)}
              </ul>
              <h3 className="mt-6 text-xl font-semibold">Then</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-6 text-lg leading-relaxed">
                {r.steps.map((s) => <li key={s}>{s}</li>)}
              </ol>
            </article>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}

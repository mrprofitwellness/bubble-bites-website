import { Fragment } from "react";
import Image from "next/image";
import CTA from "@/components/sections/CTA";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import { ideas } from "@/data/content";
import { breadcrumb, seo } from "@/lib/seo";

export const metadata = seo({
  title: "4 Easy Chocolate Snack Ideas for Kids | Bubble Bites",
  description: "Quick chocolate snacks kids can help make in 5 minutes or less: a choco-crumble shake, banana boats, an orange sunrise bowl and a no-melt lunchbox.",
  path: "/snack-ideas",
});

export default function SnackIdeasPage() {
  return (
    <>
      <JsonLd data={breadcrumb("Snack ideas", "/snack-ideas")} />
      <PageHero title="Small bar, big ideas" about="Easy chocolate snacks for kids" intro="Four things to make with one bar. Kids can do most of it. Grown-ups handle the blender and the knife." image="/images/real/shake.webp" top="var(--tang)" bottom="var(--sun)" />
      <section className="section">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2" data-reveal-each>
          {ideas.map((r) => (
            <article key={r.title} className="slab panel lively" style={{ "--c": r.slab } as React.CSSProperties}>
              <Image src={r.image} alt="" width={400} height={400} sizes="192px" className="toy food mx-auto size-56 sm:size-64" />
              <h2 className="mt-6 title-sm">
                {/* Hyphenated words stay on one line */}
                {r.title.split(" ").map((w, i) => <Fragment key={i}>{i > 0 && " "}<span className="whitespace-nowrap">{w}</span></Fragment>)}
              </h2>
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

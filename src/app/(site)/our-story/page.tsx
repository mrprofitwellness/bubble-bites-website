import Image from "next/image";
import CTA from "@/components/sections/CTA";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import { brandInfo, products } from "@/data/products";
import { breadcrumb, seo } from "@/lib/seo";

export const metadata = seo({
  title: "Our Story: Bubble Bites by Mr. Pro-Fit Wellness",
  description: "Bubble Bites is the kids' chocolate brand from Mr. Pro-Fit Wellness, made in India. Why we made a sugar-free bar, and what we promise parents.",
  path: "/our-story",
});

const promises = [
  { title: "We print what's true", text: "The full label is on this website, including the numbers that don't flatter us.", slab: "var(--sky)" },
  { title: "We don't sell magic", text: "It's a chocolate bar. It won't top the class for your child, and we'll never say it will.", slab: "var(--sun)" },
  { title: "We keep it small", text: "Thirteen grams is enough to feel like a treat and small enough to still want dinner.", slab: "var(--leaf)" },
];

export default function OurStoryPage() {
  return (
    <>
      <JsonLd data={breadcrumb("Our story", "/our-story")} />
      <PageHero title="It started with one more please" about="The story of Bubble Bites by Mr. Pro-Fit Wellness" intro="Every parent knows the question. Every parent knows the pause before the answer." image="/images/real/mascot.webp" top="var(--berry)" bottom="var(--caramel)" />

      <section className="section">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div className="space-y-6 text-xl leading-relaxed">
            <h2 className="title">The gap in the snack drawer</h2>
            <p>Kids love snacks. But look at what&apos;s on offer. On one side, sweets that are mostly sugar. On the other, healthy things that taste like the box they came in.</p>
            <p>We wanted a third thing: real dark chocolate, with no sugar, in a size that makes sense for a child.</p>
            <p>Then we added two herbs that many Indian families already know, Shankhpushpi and Brahmi. Ask your nani. She probably has an opinion.</p>
          </div>
          <div data-reveal-each="fan" className="well flex justify-center px-6 py-14 [--c:var(--sky-soft)]">
            {products.map((p, i) => (
              <Image key={p.id} src={p.packagingInner} alt={`${p.name} bar`} width={730} height={1000} sizes="190px" style={{ "--from": ["45%", "0px", "-45%"][i] } as React.CSSProperties} className={`h-auto w-[31%] max-w-56 ${["-mr-3 -rotate-[10deg]", "z-10 -translate-y-4", "-ml-3 rotate-[10deg]"][i]}`} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="mx-auto max-w-7xl">
          <h2 className="title" data-reveal>Three promises to parents</h2>
          <ul data-reveal-each className="under-title grid gap-6 md:grid-cols-3">
            {promises.map((p) => (
              <li key={p.title} className="slab card" style={{ "--c": p.slab } as React.CSSProperties}>
                <h3 className="text-3xl font-bold leading-tight">{p.title}</h3>
                <p className="mt-3 text-lg leading-relaxed">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section">
        <div className="slab panel mx-auto max-w-7xl [--c:var(--sun)]" data-reveal>
          <h2 className="title-sm">Made by Mr. Pro-Fit Wellness</h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed">
            Bubble Bites is the children&apos;s chocolate brand of Mr. Pro-Fit Wellness, an Indian health and fitness nutrition company. Every bar is made in India, and your calls and emails go straight to the same team.
          </p>
          <a href={brandInfo.parentUrl} target="_blank" rel="noopener" className="slab slab-sm press btn mt-6">Visit Mr. Pro-Fit Wellness</a>
        </div>
      </section>
      <CTA />
    </>
  );
}

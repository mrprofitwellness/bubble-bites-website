import Link from "next/link";
import CTA from "@/components/sections/CTA";
import Faq from "@/components/ui/Faq";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import { faqs } from "@/data/content";
import { brandInfo } from "@/data/products";
import { breadcrumb, seo } from "@/lib/seo";

export const metadata = seo({
  title: "Is Bubble Bites Good for Kids? Parents' Questions",
  description: "Straight answers for parents about Bubble Bites chocolate bars: sugar, maltitol, protein, allergies, medicine, storage and how to order.",
  path: "/parents",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.flatMap((g) => g.items).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function ParentsPage() {
  return (
    <>
      <JsonLd data={breadcrumb("For parents", "/parents")} />
      <JsonLd data={jsonLd} />
      <PageHero title="You read the label. Good." about="Is Bubble Bites good for kids?" intro="So do we. These are the questions parents ask about a chocolate bar for kids, with the plain answers." image="/images/real/mascot-point.webp" top="var(--tang)" bottom="var(--sky)" />
      <div className="section">
        <div className="mx-auto max-w-7xl space-y-[calc(var(--gap)/2)]">
        {faqs.map((g) => (
          <section key={g.group} className="grid items-start gap-x-12 gap-y-6 lg:grid-cols-[1fr_2fr]">
            <h2 className="title-sm">{g.group}</h2>
            <Faq items={g.items} />
          </section>
        ))}
        <p className="max-w-2xl text-xl leading-relaxed">
          Comparing bars? Read our <Link href="/sugar-free-chocolate-for-kids" className="font-bold underline underline-offset-4">guide to sugar-free chocolate for kids</Link>.
        </p>
        <p className="max-w-2xl text-xl leading-relaxed">
          Something we missed? Call <a className="font-bold underline underline-offset-4" href={`tel:${brandInfo.phone.replace(/\s/g, "")}`}>{brandInfo.phone}</a> or
          write to <a className="font-bold underline underline-offset-4" href={`mailto:${brandInfo.email}`}>{brandInfo.email}</a>.
        </p>
        </div>
      </div>
      <CTA />
    </>
  );
}

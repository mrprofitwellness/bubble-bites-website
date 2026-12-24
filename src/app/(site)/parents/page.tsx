import type { Metadata } from "next";
import CTA from "@/components/sections/CTA";
import Faq from "@/components/ui/Faq";
import PageHero from "@/components/ui/PageHero";
import { faqs } from "@/data/content";
import { brandInfo } from "@/data/products";

export const metadata: Metadata = {
  title: "Questions from parents",
  description: "Straight answers about sugar, protein, maltitol, allergies, storage and ordering Bubble Bites.",
  alternates: { canonical: "/parents" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.flatMap((g) => g.items).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function ParentsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero title="You read the label. Good." intro="So do we. These are the questions parents ask about a chocolate bar for kids, with the plain answers." image="/images/clay/mascot-point.webp" world="#BFE6F7" />
      <div className="px-5 pb-28 pt-8">
        <div className="mx-auto max-w-6xl space-y-16 sm:space-y-24">
        {faqs.map((g) => (
          <section key={g.group} className="grid items-start gap-6 lg:grid-cols-[1fr_2fr]">
            <h2 className="text-3xl font-bold leading-tight sm:text-4xl">{g.group}</h2>
            <Faq items={g.items} />
          </section>
        ))}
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

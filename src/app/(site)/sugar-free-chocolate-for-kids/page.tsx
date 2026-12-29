import Link from "next/link";
import CTA from "@/components/sections/CTA";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import { article, breadcrumb, seo } from "@/lib/seo";

const path = "/sugar-free-chocolate-for-kids";

const description = "Is sugar-free chocolate OK for kids? What maltitol is, how much is sensible, how to read the label and who should ask a doctor first.";

export const metadata = seo({ title: "Sugar-Free Chocolate for Kids: A Parent's Guide", description, path });

const link = "font-bold underline underline-offset-4";

const checks = [
  { title: "Total sugar and added sugar", text: "Look for both. \"No added sugar\" can still mean plenty of sugar from dates, milk or fruit." },
  { title: "The sweetener", text: "If it's sugar-free and sweet, something else is doing the job. The ingredients list has to name it." },
  { title: "Serving size", text: "Check that the serving matches the bar. Numbers per 100g make it easier to compare two bars." },
  { title: "Fat and calories", text: "Sugar-free doesn't mean light. Chocolate gets a lot of its energy from cocoa butter." },
];

export default function GuidePage() {
  return (
    <>
      <JsonLd data={breadcrumb("Sugar-free chocolate for kids", path)} />
      <JsonLd data={article("Sugar-free chocolate for kids: a parent's guide", description, path)} />
      <PageHero title="Sugar-free chocolate for kids, explained" intro="We make one, so we're not neutral. That's why this guide includes the awkward bits too." image="/images/real/maltitol.webp" top="var(--choc)" bottom="var(--caramel)" />

      <article className="section">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl space-y-12 text-lg leading-relaxed">
            <section>
              <h2 className="title-sm">Is it OK for children?</h2>
              <p className="mt-3">Think of it like any other chocolate: something small, now and then. Sugar-free doesn&apos;t make it a health food. It doesn&apos;t replace fruit, meals or brushing teeth.</p>
              <p className="mt-4">Talk to your doctor first if your child has diabetes, a food allergy or a tummy condition, takes regular medicine or is under 5.</p>
            </section>
            <section>
              <h2 className="title-sm">Why parents look for less sugar</h2>
              <p className="mt-3">
                The World Health Organization advises keeping free sugars below 10% of daily energy, and says going down to 5% may help further. That covers sugar added to food, and the sugar in honey, syrups and fruit juice. <a href="https://www.who.int/news-room/fact-sheets/detail/healthy-diet" target="_blank" rel="noopener noreferrer" className={link}>Read the WHO advice</a>.
              </p>
            </section>
            <section>
              <h2 className="title-sm">Sugar-free or no added sugar?</h2>
              <p className="mt-3">They sound the same but they aren&apos;t. Sugar-free is about how much sugar is in the finished chocolate. No added sugar only means nobody put extra in, so a bar made with milk, dates or fruit can still have plenty.</p>
              <p className="mt-4">The quickest way to tell is the total sugar line on the back of the pack. Trust that over the big words on the front.</p>
            </section>
            <section>
              <h2 className="title-sm">What is maltitol?</h2>
              <p className="mt-3">Maltitol is a sugar alcohol, also called a polyol. It tastes close to sugar and has fewer calories per gram. It counts as a carbohydrate on the label, and it still raises blood sugar, only less than sugar does.</p>
              <p className="mt-4">Eat a lot of it and it can have a laxative effect. Small tummies notice sooner, so start with one small bar and see how it goes.</p>
            </section>
          </div>

          <h2 className="title mt-[calc(var(--gap)/2)]" data-reveal>Four things to check on any label</h2>
          <ul data-reveal-each className="under-title grid gap-6 md:grid-cols-2">
            {checks.map((c, i) => (
              <li key={c.title} className="slab card" style={{ "--c": ["var(--sun)", "var(--sky)", "var(--leaf)", "#ffa46e"][i] } as React.CSSProperties}>
                <h3 className="text-2xl font-bold leading-tight">{c.title}</h3>
                <p className="mt-2 text-lg leading-relaxed">{c.text}</p>
              </li>
            ))}
          </ul>

          <div className="mt-[calc(var(--gap)/2)] max-w-2xl text-lg leading-relaxed">
            <h2 className="title-sm">How Bubble Bites compares with that list</h2>
            <p className="mt-3">Our bars have 0g total sugar and 0g added sugar, sweetened with maltitol. A 15g serving has 84.80 kcal and 5.27g of fat. The bars also contain Shankhpushpi and Brahmi, two herbs used in Ayurveda, so ask your doctor first if your child takes medicine.</p>
            <p className="mt-4">
              See <Link href="/ingredients" className={link}>every ingredient and the full label</Link>, or the <Link href="/parents" className={link}>questions parents ask us</Link>.
            </p>
          </div>
        </div>
      </article>
      <CTA />
    </>
  );
}

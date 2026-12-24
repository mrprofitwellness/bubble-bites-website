import Image from "next/image";
import Link from "next/link";
import { brandInfo, products } from "@/data/products";

export default function BrandStory() {
  return (
    <section id="story" className="section">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div data-reveal-each="fan" className="clay-dent relative flex justify-center px-6 py-12 [--c:var(--sky-soft)] sm:py-16">
          {products.map((p, i) => (
            <Image
              key={p.id}
              src={p.packagingInner}
              alt={`${p.name} bar`}
              width={730}
              height={1000}
              sizes="190px"
              style={{ "--from": ["45%", "0px", "-45%"][i] } as React.CSSProperties}
              className={`h-auto w-[31%] max-w-56 drop-shadow-[0_14px_12px_rgb(27_47_99/.35)] ${["-mr-3 -rotate-[10deg]", "z-10 -translate-y-4", "-ml-3 rotate-[10deg]"][i]}`}
            />
          ))}
        </div>

        <div data-reveal>
          <h2 className="title">Snack smart. Play hard.</h2>
          <div className="mt-6 max-w-xl space-y-4 text-lg leading-relaxed sm:text-xl">
            <p>Kids love snacks. But most are either full of sugar or taste like cardboard.</p>
            <p>So we took dark chocolate, left out the sugar, and added Shankhpushpi and Brahmi, two herbs Indian families already know.</p>
            <p>Bubble Bites is made in India by <a href={brandInfo.parentUrl} target="_blank" rel="noopener" className="whitespace-nowrap font-bold underline underline-offset-4">Mr. Pro-Fit Wellness</a>.</p>
            <Link href="/our-story" className="clay clay-sm clay-press clay-btn mt-3 [--c:var(--sun)]">Read our story</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

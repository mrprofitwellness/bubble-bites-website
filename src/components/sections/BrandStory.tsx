import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";

export default function BrandStory() {
  return (
    <section id="story" className="relative px-5 pb-20 pt-32 sm:pb-32 sm:pt-56">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
        <div className="clay-dent relative flex justify-center px-6 py-12 [--c:var(--sky-soft)] sm:py-16">
          {products.map((p, i) => (
            <Image
              key={p.id}
              src={p.packagingInner}
              alt={`${p.name} bar`}
              width={730}
              height={1000}
              sizes="190px"
              className={`h-auto w-[36%] max-w-48 drop-shadow-[0_14px_12px_rgb(27_47_99/.35)] ${["-mr-5 -rotate-12", "z-10 -translate-y-4", "-ml-5 rotate-12"][i]}`}
            />
          ))}
        </div>

        <div>
          <h2 className="text-4xl font-bold leading-[1.05] sm:text-6xl">Snack smart. Play hard.</h2>
          <div className="mt-6 max-w-xl space-y-5 text-lg leading-relaxed sm:text-xl">
            <p>Kids love snacks. But most are either full of sugar or taste like cardboard.</p>
            <p>So we took dark chocolate, left out the sugar, and added Shankhpushpi and Brahmi, two herbs Indian families already know.</p>
            <p>Bubble Bites is made in India by Mr. Pro-Fit Wellness.</p>
            <Link href="/our-story" className="clay clay-sm clay-press clay-btn [--c:var(--sun)]">Read our story</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import AddToBox from "@/components/order/AddToBox";
import { products } from "@/data/products";

export default function FlavorShowcase() {
  return (
    <section id="flavors" className="section">
      <div className="mx-auto max-w-6xl">
        <h2 className="title max-w-2xl" data-reveal>Three flavours. Expect arguments.</h2>

        {/* The packs stick out 3rem above their cards, so the list starts that much lower */}
        <ul data-reveal-each className="mt-[calc(var(--head)+3rem)] grid gap-x-6 gap-y-[4.5rem] md:grid-cols-3">
          {products.map((p) => (
            <li key={p.id} className="clay card lively flex flex-col items-center !pt-0 text-center" style={{ "--c": p.clay } as React.CSSProperties}>
              <div className="relative -mt-12 w-[62%] max-w-56">
                <Image
                  src={p.packagingInner}
                  alt={`${p.name} Bubble Bites bar`}
                  width={730}
                  height={1000}
                  sizes="224px"
                  className="toy h-auto w-full -rotate-3 drop-shadow-[0_16px_14px_rgb(27_47_99/.35)]"
                />
                <Image src={p.clayImage} alt="" width={400} height={400} sizes="96px" className="absolute -bottom-5 -right-10 size-24 rotate-12 md:max-lg:-right-6 md:max-lg:size-16" />
              </div>
              <h3 className="mt-9 text-3xl md:max-lg:text-2xl font-bold">
                <Link href={`/flavours/${p.id}`} className="-my-1 inline-block py-1.5 underline-offset-4 hover:underline">{p.name}</Link>
              </h3>
              <p className="mt-1 font-display text-lg font-medium">{p.tagline}</p>
              <p className="mt-3 text-base leading-relaxed">{p.description}</p>
              <Link href={`/flavours/${p.id}`} aria-label={`Taste and label: ${p.name}`} className="mt-auto flex min-h-11 items-center pt-2 font-bold underline underline-offset-4">
                Taste and label
              </Link>
              <AddToBox product={{ id: p.id, name: p.name }} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

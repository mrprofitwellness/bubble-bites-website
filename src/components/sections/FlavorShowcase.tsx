import Image from "next/image";
import Link from "next/link";
import AddToBox from "@/components/order/AddToBox";
import { products } from "@/data/products";

export default function FlavorShowcase() {
  return (
    <section id="flavors" className="band crimp !px-0 !pb-0">
      <h2 className="title edge" data-reveal>Three flavours. Expect arguments.</h2>

      {/* Three wrappers side by side, edge to edge. On phones they sit in one row to swipe, with the next one peeking in */}
      <ul className="under-title grid max-md:snap-x max-md:snap-mandatory max-md:auto-cols-[86%] max-md:grid-flow-col max-md:overflow-x-auto max-md:overscroll-x-contain max-md:[scrollbar-width:none] md:grid-cols-3">
        {products.map((p) => (
          <li key={p.id} data-pack-area className="lively relative isolate flex max-md:snap-center flex-col items-center overflow-hidden px-5 pb-12 pt-10 text-center sm:pt-14 md:max-lg:px-6 md:max-lg:pt-10" style={{ backgroundColor: p.bottom }}>
            <div className="absolute inset-x-0 top-0 -z-10 h-[23rem] sm:h-[27rem] md:max-lg:h-[17.5rem]" style={{ backgroundColor: p.top }} aria-hidden />
            <h3 className="whitespace-nowrap text-[clamp(2.75rem,3.9vw,4rem)] leading-none text-milk md:max-lg:text-[min(3.7vw,2.25rem)]">
              <Link href={`/flavours/${p.id}`} className="inline-block py-1 md:max-lg:py-2 underline-offset-8 hover:underline">{p.name}</Link>
            </h3>
            <div className="relative mt-8 w-52 sm:w-64 md:max-lg:mt-6 md:max-lg:w-40">
              <Image data-pack src={p.packagingInner} alt={`${p.name} Bubble Bites bar`} width={730} height={1000} sizes="256px" className="toy food h-auto w-full" />
              <Image src={p.photo} alt="" width={640} height={640} sizes="176px" className="food absolute -bottom-8 -left-16 h-auto w-32 sm:-left-24 sm:w-44 md:max-lg:-left-10 md:max-lg:w-24 lg:max-xl:-left-10 lg:max-xl:w-36" />
            </div>
            <p className="mt-12 text-balance font-display text-2xl leading-tight md:max-lg:text-xl">{p.tagline}</p>
            <p className="mt-2 max-w-sm text-balance text-lg leading-relaxed">{p.description}</p>
            <div className="mt-auto w-full max-w-xs">
              <AddToBox product={{ id: p.id, name: p.name }}>
                <Link href={`/flavours/${p.id}`} aria-label={`Taste and label: ${p.name}`}>Taste and label</Link>
              </AddToBox>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

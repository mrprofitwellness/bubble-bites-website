import Image from "next/image";
import Link from "next/link";
import AddToBox from "@/components/order/AddToBox";
import { products } from "@/data/products";

export default function FlavorShowcase() {
  return (
    <section id="flavors" className="px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="max-w-2xl text-4xl font-bold leading-[1.05] sm:text-6xl">Three flavours. Expect arguments.</h2>

        <ul className="mt-16 grid gap-x-7 gap-y-20 md:mt-24 md:grid-cols-3">
          {products.map((p) => (
            <li key={p.id} className="clay flex flex-col items-center px-7 pb-5 text-center" style={{ "--c": p.clay } as React.CSSProperties}>
              <div className="relative -mt-12 w-[62%] max-w-56">
                <Image
                  src={p.packagingInner}
                  alt={`${p.name} Bubble Bites bar`}
                  width={730}
                  height={1000}
                  sizes="224px"
                  className="h-auto w-full -rotate-3 drop-shadow-[0_16px_14px_rgb(27_47_99/.35)]"
                />
                <Image src={p.clayImage} alt="" width={400} height={400} sizes="96px" className="absolute -bottom-5 -right-10 size-24 rotate-12" />
              </div>
              <h3 className="mt-10 text-3xl font-bold">
                <Link href={`/flavours/${p.id}`} className="underline-offset-4 hover:underline">{p.name}</Link>
              </h3>
              <p className="mt-1 font-display text-lg font-medium">{p.tagline}</p>
              <p className="mt-3 text-base leading-relaxed">{p.description}</p>
              <Link href={`/flavours/${p.id}`} className="mt-2 flex min-h-11 items-center font-bold underline underline-offset-4">
                More about {p.name}
              </Link>
              <AddToBox product={{ id: p.id, name: p.name }} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToBox from "@/components/order/AddToBox";
import OpenMe from "@/components/play/OpenMe";
import Nutrition from "@/components/sections/Nutrition";
import JsonLd from "@/components/ui/JsonLd";
import { flavourNotes } from "@/data/content";
import { products, type Product } from "@/data/products";
import { breadcrumb, seo, siteUrl } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.id }));

/** "Sugar-Free Orange Chocolate Bar" */
const barName = (p: Product) => `Sugar-Free ${p.name.replace(" Chocolate", "")} Chocolate Bar`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = products.find((x) => x.id === slug);
  if (!p) return {};
  return seo({
    title: `${barName(p)} for Kids | Bubble Bites`,
    description: `${p.tagline}. A ${p.weight} Bubble Bites dark chocolate bar for kids with 0g sugar. See the taste, ingredients and full label.`,
    path: `/flavours/${p.id}`,
  });
}

export default async function FlavourPage({ params }: Props) {
  const { slug } = await params;
  const p = products.find((x) => x.id === slug);
  if (!p) notFound();
  const notes = flavourNotes[p.id];

  // When prices are public, add `offers` here so Google can show the price in results
  const product = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `Bubble Bites ${barName(p)}`,
    description: p.description,
    "@id": `${siteUrl}/flavours/${p.id}#product`,
    image: siteUrl + p.packagingInner,
    url: `${siteUrl}/flavours/${p.id}`,
    category: "Chocolate Bars",
    weight: { "@type": "QuantitativeValue", value: 13, unitCode: "GRM" },
    brand: { "@type": "Brand", name: "Bubble Bites" },
    manufacturer: { "@type": "Organization", name: "Lerel Health Foods LLP" },
  };

  return (
    <>
      <JsonLd data={breadcrumb(`${p.name} bar`, `/flavours/${p.id}`)} />
      <JsonLd data={product} />
      <section data-pack-area className="relative isolate overflow-clip" style={{ backgroundColor: p.bottom }}>
        <div className="edge grid md:grid-cols-[1.15fr_1fr] md:gap-x-10">
          <h1 className="enter relative self-end pb-8 pt-32 text-[clamp(3.8rem,10vw,9rem)] leading-[.88] text-milk md:pt-48">
            {p.name}{" "}
            <span className="mt-4 block text-2xl leading-tight sm:text-3xl">Sugar-free dark chocolate bar for kids</span>
            <span className="absolute -inset-x-[100vw] inset-y-0 -z-10" style={{ backgroundColor: p.top }} aria-hidden />
          </h1>
          <div className="pb-14 pt-2 md:col-start-1 md:pb-20 md:pt-8">
            <p className="font-display text-2xl">{p.tagline}</p>
            <p className="mt-3 max-w-lg text-lg leading-relaxed sm:text-xl">{notes.story}</p>
            <dl className="mt-7 flex flex-wrap gap-x-10 gap-y-4">
              {[["0g", "sugar"], [p.weight, "bar"], ["2", "herbs"]].map(([n, what]) => (
                <div key={what} className="flex flex-col-reverse">
                  <dt className="font-semibold">{what}</dt>
                  <dd className="font-display text-5xl leading-none">{n}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 max-w-xs"><AddToBox product={{ id: p.id, name: p.name }} /></div>
          </div>
          <div className="relative mx-auto mb-24 w-[min(52vw,13rem)] max-md:row-start-2 max-md:mb-20 max-md:mt-32 md:col-start-2 md:row-span-2 md:row-start-1 md:mt-56 md:w-[min(68%,18rem)] md:self-center">
            {/* On phones the top colour carries on behind the pack and stops where the pack's own colours change */}
            <span className="absolute -inset-x-[100vw] -top-32 bottom-[57.4%] -z-10 md:hidden" style={{ backgroundColor: p.top }} aria-hidden />
            <OpenMe id={p.id} />
            <Image src={p.photo} alt="" width={640} height={640} sizes="200px" className="food pointer-events-none absolute -bottom-[7%] -left-[46%] h-auto w-[56%]" priority />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1.5fr_1fr]" data-reveal-each>
          <div className="slab panel [--c:var(--caramel)]">
            <h2 className="title-sm">How it tastes</h2>
            <dl className="mt-8 space-y-5">
              {[["First", notes.first], ["Then", notes.then], ["Last", notes.finish]].map(([when, what]) => (
                <div key={when} className="grid items-baseline gap-x-4 sm:grid-cols-[5rem_1fr]">
                  <dt className="text-lg">{when}</dt>
                  <dd className="font-display text-2xl font-semibold leading-tight sm:text-3xl">{what}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="slab panel">
            <h2 className="title-sm">Goes well with</h2>
            <ul className="mt-5 list-disc space-y-3 pl-5 text-lg leading-relaxed">
              {notes.pairs.map((x) => <li key={x}>{x}</li>)}
            </ul>
            <Link href="/snack-ideas" className="mt-5 flex min-h-11 items-center font-bold underline underline-offset-4">More snack ideas</Link>
          </div>
        </div>
      </section>

      <Nutrition only={p.id} />

      <section className="section !pb-[var(--gap)]">
        <div className="mx-auto max-w-7xl">
          <h2 className="title-sm">Meet the others</h2>
          <ul data-reveal-each className="under-title grid gap-6 md:grid-cols-2">
            {products.filter((x) => x.id !== p.id).map((x) => (
              <li key={x.id}>
                <Link href={`/flavours/${x.id}`} className="slab press flex items-center gap-6 p-6" style={{ "--c": x.tint } as React.CSSProperties}>
                  <Image src={x.packagingInner} alt="" width={730} height={1000} sizes="112px" className="food h-auto w-24 sm:w-28" />
                  <span>
                    <span className="block font-display text-2xl font-bold sm:text-3xl">{x.name}</span>
                    <span className="mt-1 block text-lg">{x.tagline}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

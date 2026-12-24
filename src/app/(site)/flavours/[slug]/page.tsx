import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToBox from "@/components/order/AddToBox";
import Nutrition from "@/components/sections/Nutrition";
import { flavourNotes } from "@/data/content";
import { products } from "@/data/products";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = products.find((x) => x.id === slug);
  if (!p) return {};
  return { title: `${p.name} bar`, description: `${p.tagline}. ${p.description} Sugar-free, ${p.weight}.`, alternates: { canonical: `/flavours/${p.id}` } };
}

export default async function FlavourPage({ params }: Props) {
  const { slug } = await params;
  const p = products.find((x) => x.id === slug);
  if (!p) notFound();
  const notes = flavourNotes[p.id];
  const clay = { "--c": p.clay } as React.CSSProperties;

  return (
    <>
      <section className="relative overflow-hidden px-5 pb-24 pt-32 sm:pb-36 sm:pt-40" style={{ backgroundColor: p.world }}>
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <div className="relative mx-auto w-full max-w-md pb-6">
            <div className="clay absolute inset-x-0 bottom-0 h-1/4 !rounded-[50%]" style={clay} aria-hidden />
            <Image src={p.packagingInner} alt={`${p.name} Bubble Bites bar, ${p.weight}`} width={730} height={1000} sizes="(min-width: 640px) 290px, 60vw" className="relative mx-auto h-auto w-[64%] -rotate-3 drop-shadow-[0_18px_18px_rgb(27_47_99/.35)]" priority />
            <Image src={p.clayImage} alt="" width={400} height={400} sizes="130px" className="bob absolute right-[2%] top-[8%] h-auto w-[26%]" />
            <Image src={p.clayImage} alt="" width={400} height={400} sizes="100px" className="bob absolute left-[1%] top-[42%] h-auto w-[19%] [animation-delay:-2s]" />
          </div>
          <div>
            <h1 className="text-[clamp(2.9rem,7vw,5.2rem)] font-bold leading-[.95] tracking-[-.02em]">{p.name}</h1>
            <p className="mt-3 font-display text-2xl font-medium">{p.tagline}</p>
            <p className="mt-5 max-w-lg text-lg leading-relaxed sm:text-xl">{notes.story}</p>
            <ul className="mt-6 flex flex-wrap gap-3 font-display font-semibold">
              {[`${p.weight} bar`, "0g sugar", "With Shankhpushpi and Brahmi"].map((t) => (
                <li key={t} className="rounded-full bg-milk px-4 py-2">{t}</li>
              ))}
            </ul>
            <div className="max-w-sm"><AddToBox product={{ id: p.id, name: p.name }} /></div>
          </div>
        </div>
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-10 w-full sm:h-20" aria-hidden>
          <path fill="var(--sky-pale)" d="M0 90V46C120 4 250 4 370 40s240 44 370 8S980 0 1100 30s230 48 340 8v52Z" />
        </svg>
      </section>

      <section className="px-5 pb-28 pt-10 sm:pb-40">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1.5fr_1fr]">
          <div className="clay p-8 sm:p-12" style={clay}>
            <h2 className="text-4xl font-bold sm:text-5xl">How it tastes</h2>
            <dl className="mt-8 space-y-5">
              {[["First", notes.first], ["Then", notes.then], ["Last", notes.finish]].map(([when, what]) => (
                <div key={when} className="grid items-baseline gap-x-4 sm:grid-cols-[5rem_1fr]">
                  <dt className="text-lg">{when}</dt>
                  <dd className="font-display text-2xl font-semibold leading-tight sm:text-3xl">{what}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="clay p-8 sm:p-10">
            <h2 className="text-3xl font-bold">Goes well with</h2>
            <ul className="mt-5 list-disc space-y-3 pl-5 text-lg leading-relaxed">
              {notes.pairs.map((x) => <li key={x}>{x}</li>)}
            </ul>
            <Link href="/snack-ideas" className="mt-5 flex min-h-11 items-center font-bold underline underline-offset-4">More snack ideas</Link>
          </div>
        </div>
      </section>

      <Nutrition only={p.id} />

      <section className="px-5 pb-28 pt-32 sm:pt-52">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold sm:text-5xl">Meet the others</h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {products.filter((x) => x.id !== p.id).map((x) => (
              <li key={x.id}>
                <Link href={`/flavours/${x.id}`} className="clay clay-press flex items-center gap-6 p-6" style={{ "--c": x.clay } as React.CSSProperties}>
                  <Image src={x.packagingInner} alt="" width={730} height={1000} sizes="112px" className="h-auto w-24 -rotate-6 sm:w-28" />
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

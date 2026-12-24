import Image from "next/image";
import Link from "next/link";

const clay = (c: string) => ({ "--c": c }) as React.CSSProperties;

export default function Benefits() {
  return (
    <section id="benefits" className="section">
      <div className="mx-auto max-w-6xl">
        <h2 className="title max-w-3xl" data-reveal>A treat you can say yes to</h2>

        <div data-reveal-each className="under-title grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          <div className="clay card lively relative overflow-hidden md:col-span-2 lg:col-span-4 md:pr-64" style={clay("var(--sun)")}>
            <p className="font-display text-8xl font-bold leading-none sm:text-9xl">0g</p>
            <h3 className="mt-5 text-3xl font-bold">sugar in every bar</h3>
            <p className="mt-2 max-w-md text-lg leading-relaxed">No added sugar and no total sugar. The sweetness comes from maltitol, a sugar alcohol.</p>
            <Image src="/images/clay/no-sugar.webp" alt="" width={400} height={400} sizes="220px" className="mx-auto mt-6 size-44 md:absolute md:right-10 md:top-1/2 md:mt-0 md:size-52 md:-translate-y-1/2" />
          </div>

          <div className="clay card lively lg:col-span-2" style={clay("var(--sky)")}>
            <Image src="/images/clay/lunchbox.webp" alt="" width={400} height={400} sizes="128px" className="toy -my-2 size-32" style={{ marginLeft: -14 }} />
            <h3 className="mt-5 text-2xl font-bold">Small on purpose</h3>
            <p className="mt-2 text-lg leading-relaxed">At 13g, it slips into a lunchbox, a pocket or a cricket kit.</p>
          </div>

          <div className="clay card lively lg:col-span-2" style={clay("#F9A851")}>
            <Image src="/images/clay/chocolate.webp" alt="" width={400} height={400} sizes="128px" className="toy -my-2 size-32" style={{ marginLeft: -17 }} />
            <h3 className="mt-5 text-2xl font-bold">Proper chocolate</h3>
            <p className="mt-2 text-lg leading-relaxed">Dark chocolate made with cocoa mass and cocoa butter.</p>
          </div>

          <div className="clay card lively flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-10 md:col-span-2 lg:col-span-4" style={clay("var(--leaf)")}>
            <Image src="/images/clay/shankhpushpi.webp" alt="" width={400} height={400} sizes="192px" className="toy size-40 shrink-0 max-sm:-ml-4 sm:size-48" />
            <div>
              <h3 className="text-3xl font-bold">Two herbs with a long history</h3>
              <p className="mt-2 text-lg leading-relaxed">
                Every bar includes Shankhpushpi and Brahmi. Both have been used in Ayurveda for generations, where they are traditionally linked with memory and focus.
              </p>
              <Link href="/ingredients" className="clay clay-sm clay-press clay-btn mt-6">Meet every ingredient</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";

export default function GamesTeaser() {
  return (
    <section className="px-5 pb-20 sm:pb-32">
      <div className="clay mx-auto grid max-w-6xl items-center gap-8 p-7 [--c:var(--sky)] sm:p-12 md:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 className="text-4xl font-bold leading-[1.05] sm:text-6xl">Got two minutes? Play.</h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed">Pop bubbles, match snacks and help our mascot dodge the grumpy sugar cubes.</p>
          <Link href="/games" className="clay clay-sm clay-press clay-btn mt-7 [--c:var(--sun)]">Play the games</Link>
        </div>
        <div className="relative mx-auto h-64 w-full max-w-xs">
          <Image src="/images/clay/mascot.webp" alt="" width={900} height={1042} sizes="180px" className="absolute bottom-0 left-1/2 h-auto w-44 -translate-x-1/2" />
          <Image src="/images/clay/chocolate.webp" alt="" width={400} height={400} sizes="72px" className="bob absolute left-2 top-2 size-16" />
          <Image src="/images/clay/sugar.webp" alt="" width={400} height={400} sizes="80px" className="bob absolute right-0 top-0 size-20 [animation-delay:-2s]" />
        </div>
      </div>
    </section>
  );
}

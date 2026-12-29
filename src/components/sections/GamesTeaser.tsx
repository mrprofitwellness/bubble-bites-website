import Image from "next/image";
import Link from "next/link";

export default function GamesTeaser() {
  return (
    <section className="band crimp on-dark !pb-0 text-milk [--c:var(--teal)]">
      <div className="mx-auto grid max-w-7xl items-end gap-x-10 lg:grid-cols-[1fr_1.15fr]">
        <div className="lg:self-center lg:pb-[calc(var(--gap)*.8)]">
          <h2 className="title" data-reveal>Dodge the grumpy sugar cubes</h2>
          <p className="mt-5 max-w-md text-xl leading-relaxed">Four free games for kids. Catch chocolate, pop bubbles, match snacks and count to 10. No sign-up and nothing to buy.</p>
          <Link href="/games" className="slab slab-sm press btn mt-8 text-ink [--c:var(--sun)]">Play the games</Link>
        </div>
        <div className="relative mx-auto mt-12 aspect-[6/5] w-full max-w-xl lg:mt-0">
          <Image src="/images/real/mascot.webp" alt="The Bubble Bites mascot with both hands up" width={900} height={1042} sizes="(min-width: 640px) 400px, 70vw" className="food absolute -bottom-[2%] left-[20%] h-auto w-[60%]" />
          <Image src="/images/real/sugar.webp" alt="" width={640} height={640} sizes="180px" className="food bob absolute left-0 top-0 h-auto w-[23%] [--tilt:-6deg]" />
          <Image src="/images/real/sugar.webp" alt="" width={640} height={640} sizes="140px" className="food bob absolute right-0 top-[7%] h-auto w-[18%] [--tilt:8deg] [animation-delay:-2.4s]" />
          <Image src="/images/real/chocolate.webp" alt="" width={640} height={640} sizes="140px" className="food absolute bottom-[3%] right-[-4%] h-auto w-[25%] max-sm:right-0" />
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";

/** Coloured opening for the inner pages, ending in the same wave as the homepage */
export default function PageHero({ title, intro, image, world, children }: { title: string; intro: string; image: string; world: string; children?: React.ReactNode }) {
  return (
    <section className="section-hero relative overflow-hidden" style={{ backgroundColor: world }}>
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1.6fr_1fr]">
        <div className="enter">
          <h1 className="text-[clamp(2.7rem,7vw,5rem)] font-bold leading-[.98] tracking-[-.02em]">{title}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed sm:text-xl">{intro}</p>
          {children}
        </div>
        <Image src={image} alt="" width={900} height={1042} sizes="(min-width: 768px) 320px, 200px" className="bob mx-auto h-auto w-48 md:w-80" priority />
      </div>
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-[var(--wave)] w-full" aria-hidden>
        <path fill="var(--sky-pale)" d="M0 90V46C120 4 250 4 370 40s240 44 370 8S980 0 1100 30s230 48 340 8v52Z" />
      </svg>
    </section>
  );
}

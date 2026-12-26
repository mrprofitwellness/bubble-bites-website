import Image from "next/image";

/** Opening for the inner pages, split into two colours like the wrapper */
export default function PageHero({ title, about, intro, image, top, bottom, children }: { title: string; about?: string; intro: string; image?: string; top: string; bottom: string; children?: React.ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden" style={{ backgroundColor: bottom }}>
      <div className="edge grid md:grid-cols-[1.5fr_1fr] md:gap-x-10">
        <h1 className="enter relative self-end pb-8 pt-32 text-[clamp(3.1rem,7.4vw,6.5rem)] leading-[.92] text-milk md:pt-44">
          {title}{about && <span className="mt-4 block text-2xl leading-tight sm:text-3xl">{" "}{about}</span>}
          <span className="absolute -inset-x-[100vw] -top-[40rem] bottom-0 -z-10" style={{ backgroundColor: top }} aria-hidden />
        </h1>
        <div className="pb-12 pt-7 md:col-start-1 md:pb-16">
          <p className="max-w-xl text-xl font-medium leading-relaxed sm:text-2xl sm:leading-relaxed">{intro}</p>
          {children}
        </div>
        {image && <Image src={image} alt="" width={900} height={1042} sizes="(min-width: 768px) 420px, 240px" className="food mx-auto h-auto w-60 max-md:-mt-4 max-md:mb-8 md:col-start-2 md:row-span-2 md:row-start-1 md:w-full md:max-w-md md:self-end md:pb-8 md:pt-28" priority />}
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";

const inside = [
  { image: "cocoa", name: "Cocoa", text: "Roasted and ground. All the chocolate taste starts here." },
  { image: "maltitol", name: "Maltitol", text: "Does the sweetening, so sugar can stay out." },
  { image: "brahmi", name: "Brahmi", text: "A little green herb that loves wet places." },
  { image: "shankhpushpi", name: "Shankhpushpi", text: "A small flower with a very long name." },
];

export default function Inside() {
  return (
    <section className="band crimp [--c:var(--caramel)]">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <h2 className="title max-w-2xl" data-reveal>Can you name everything inside?</h2>
          <Link href="/ingredients" className="slab slab-sm press btn">Meet every ingredient</Link>
        </div>
        <ul data-reveal-each="pop" className="under-title grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4 lg:gap-x-8">
          {inside.map((x) => (
            <li key={x.name} className="lively text-center">
              <Image src={`/images/real/${x.image}.webp`} alt="" width={640} height={640} sizes="(min-width: 1024px) 230px, 42vw" className="toy food mx-auto h-auto w-full max-w-56" />
              <h3 className="mt-4 text-2xl leading-tight max-[350px]:text-xl sm:text-3xl">{x.name}</h3>
              <p className="mx-auto mt-2 max-w-60 text-base leading-relaxed sm:text-lg">{x.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

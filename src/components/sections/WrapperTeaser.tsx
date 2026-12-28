import Image from "next/image";
import Link from "next/link";

const made = [
  { file: "made-1", alt: "A pink and yellow wrapper called Meera's Moon Dust", turn: "-mr-4 -rotate-[8deg]", from: "45%" },
  { file: "made-2", alt: "A purple and green wrapper called Kabir's Rocket Fudge", turn: "z-10 -translate-y-5", from: "0px" },
  { file: "made-3", alt: "A blue and white wrapper called Zoya's Thunder Toffee", turn: "-ml-4 rotate-[8deg]", from: "-45%" },
];

export default function WrapperTeaser() {
  return (
    <section className="band crimp overflow-x-clip [--c:var(--caramel)]">
      <div className="mx-auto grid max-w-7xl items-center gap-x-12 gap-y-14 lg:grid-cols-[1.15fr_1fr]">
        <div data-reveal-each="fan" className="flex justify-center px-3 pt-5 max-lg:order-2">
          {made.map((m) => (
            <Image key={m.file} src={`/images/real/${m.file}.webp`} alt={m.alt} width={730} height={1000} sizes="(min-width: 1024px) 230px, 33vw" style={{ "--from": m.from } as React.CSSProperties} className={`food h-auto w-[34%] max-w-60 ${m.turn}`} />
          ))}
        </div>
        <div>
          <h2 className="title" data-reveal>Put your name on a chocolate bar</h2>
          <p className="mt-5 max-w-md text-xl leading-relaxed">Pick the colours, choose who lives inside and stick things all over it. Then keep the picture.</p>
          <Link href="/make-a-wrapper" className="slab slab-sm press btn mt-8 [--c:var(--sun)]">Make my wrapper</Link>
        </div>
      </div>
    </section>
  );
}

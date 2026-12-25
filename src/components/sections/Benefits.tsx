import Image from "next/image";

const facts = [
  { big: "0g", title: "sugar in every bar", text: "No added sugar and no total sugar. The sweetness comes from maltitol, a sugar alcohol." },
  { big: "13g", title: "and small on purpose", text: "It slips into a lunchbox, a pocket or a cricket kit, and still leaves room for dinner." },
  { big: "2", title: "herbs your nani knows", text: "Shankhpushpi and Brahmi, used in Ayurveda for generations and traditionally linked with memory and focus." },
];

export default function Benefits() {
  return (
    <section id="benefits">
      <div className="on-dark relative overflow-hidden bg-berry text-milk">
        <div className="mx-auto max-w-[82.5rem] px-5 pt-[calc(var(--gap)*.7)] lg:absolute lg:inset-0 lg:z-10 lg:flex lg:items-center lg:pt-0">
          <h2 className="title lg:max-w-[23rem] xl:max-w-[27rem]" data-reveal>A treat you can say yes to</h2>
        </div>
        <Image src="/images/real/kid-wide.webp" alt="A laughing child holding a Dark Chocolate Bubble Bites bar over one eye" width={2400} height={1296} sizes="100vw" className="h-auto w-full max-lg:hidden" />
        <Image src="/images/real/kid.webp" alt="A laughing child holding a Dark Chocolate Bubble Bites bar over one eye" width={1200} height={1100} sizes="100vw" className="h-auto w-full [mask-image:linear-gradient(transparent,#000_22%)] lg:hidden" />
      </div>

      <ul className="mx-auto grid max-w-[82.5rem] gap-x-12 gap-y-10 px-5 py-[calc(var(--gap)*.7)] md:grid-cols-3" data-reveal-each>
        {facts.map((f) => (
          <li key={f.big}>
            <p className="font-display text-[clamp(5.5rem,10vw,9rem)] leading-[.85] text-berry">{f.big}</p>
            <h3 className="mt-6 text-3xl leading-tight">{f.title}</h3>
            <p className="mt-2 max-w-sm text-lg leading-relaxed">{f.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

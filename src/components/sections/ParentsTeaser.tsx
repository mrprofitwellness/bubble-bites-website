import Image from "next/image";
import Link from "next/link";
import Faq from "@/components/ui/Faq";
import { faqs } from "@/data/content";

const all = faqs.flatMap((g) => g.items);
const top = ["Is it really sugar-free?", "How much protein is in a bar?", "How many can my child have?", "My child has a food allergy. Is it safe?", "Will it make my child smarter?", "How do I order?"].map((q) => all.find((f) => f.q === q)!);

export default function ParentsTeaser() {
  return (
    <section className="band crimp [--c:var(--sky-pale)]">
      <div className="mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="title lg:-mt-[.05em]" data-reveal>Parents ask. We answer straight.</h2>
          <Link href="/parents" className="slab slab-sm press btn mt-8 [--c:var(--sky)]">All questions</Link>
          <p className="mt-6 max-w-sm text-lg leading-relaxed">
            New to maltitol? Read our <Link href="/sugar-free-chocolate-for-kids" className="font-bold underline underline-offset-4">guide to sugar-free chocolate for kids</Link>.
          </p>
          <Image src="/images/real/mascot-point.webp" alt="" data-reveal="pop" width={900} height={1042} sizes="256px" className="mt-8 h-auto food w-60 max-lg:hidden" />
        </div>
        <Faq items={top} openFirst />
      </div>
    </section>
  );
}

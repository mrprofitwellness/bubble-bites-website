import Image from "next/image";
import Link from "next/link";
import Faq from "@/components/ui/Faq";
import { faqs } from "@/data/content";

const all = faqs.flatMap((g) => g.items);
const top = ["Is it really sugar-free?", "How much protein is in a bar?", "How many can my child have?", "Will it make my child smarter?"].map((q) => all.find((f) => f.q === q)!);

export default function ParentsTeaser() {
  return (
    <section className="px-5 pb-20 sm:pb-32">
      <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="text-4xl font-bold leading-[1.05] sm:text-6xl">Parents ask. We answer straight.</h2>
          <Link href="/parents" className="clay clay-sm clay-press clay-btn mt-8 [--c:var(--sky)]">All questions</Link>
          <Image src="/images/clay/mascot-point.webp" alt="" width={900} height={1042} sizes="256px" className="mt-8 h-auto w-64 max-lg:hidden" />
        </div>
        <Faq items={top} openFirst />
      </div>
    </section>
  );
}

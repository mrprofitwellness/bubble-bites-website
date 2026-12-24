import Image from "next/image";
import Link from "next/link";
import { ideas } from "@/data/content";

export default function IdeasTeaser() {
  return (
    <section className="px-5 pb-20 sm:pb-32">
      <div className="clay mx-auto grid max-w-6xl items-center gap-10 p-7 [--c:var(--sun)] sm:p-12 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <h2 className="text-4xl font-bold leading-[1.05] sm:text-5xl">Eat it plain, or make a mess</h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed">Shakes, boats and bowls that kids can put together themselves. None take more than five minutes.</p>
          <Link href="/snack-ideas" className="clay clay-sm clay-press clay-btn mt-7">See all snack ideas</Link>
        </div>
        <ul className="grid grid-cols-3 gap-3 sm:gap-5">
          {ideas.slice(0, 3).map((r) => (
            <li key={r.title} className="clay-dent flex flex-col items-center px-2 py-5 text-center [--c:#fff1a8]">
              <Image src={r.image} alt="" width={400} height={400} sizes="140px" className="h-auto w-full max-w-32" />
              <h3 className="mt-3 text-base font-semibold leading-tight sm:text-xl">{r.title}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

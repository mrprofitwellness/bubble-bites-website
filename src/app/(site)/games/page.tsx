import GameRoom from "@/components/games/GameRoom";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import Link from "next/link";
import { breadcrumb, seo } from "@/lib/seo";

export const metadata = seo({
  title: "Free Online Games for Kids, No Sign-Up | Bubble Bites",
  description: "Play four free games for kids: Bubble Pop, Snack Match, Choco Catch and Count to 10. No sign-up, nothing to buy and nothing to download.",
  path: "/games",
});

export default function GamesPage() {
  return (
    <>
      <JsonLd data={breadcrumb("Games", "/games")} />
      <PageHero title="Playtime!" about="Free games for kids, no sign-up" intro="Four quick games for snack breaks, car rides and waiting for dinner. Pick one and go." image="/images/real/mascot.webp" top="var(--teal)" bottom="var(--leaf)" />
      <div className="section !pb-[var(--gap)]">
        <GameRoom />
        <div className="slab mx-auto mt-6 flex max-w-5xl flex-wrap items-center justify-between gap-5 p-6 sm:p-8 [--c:var(--caramel)]">
          <div>
            <h2 className="text-3xl sm:text-4xl">Rather draw something?</h2>
            <p className="mt-2 text-lg">Design a chocolate wrapper with your own name on it.</p>
          </div>
          <Link href="/make-a-wrapper" className="slab slab-sm press btn [--c:var(--sun)]">Make my wrapper</Link>
        </div>
        <div className="mx-auto mt-[calc(var(--gap)/2)] max-w-5xl text-lg leading-relaxed">
          <h2 className="title-sm">For grown-ups</h2>
          <p className="mt-3 max-w-2xl">The games are made by Bubble Bites, a chocolate brand, so our chocolate appears in them. They are free, with no sign-up and nothing to buy inside them. Best scores are saved only on this device.</p>
        </div>
      </div>
    </>
  );
}

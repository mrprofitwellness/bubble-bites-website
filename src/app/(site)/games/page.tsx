import type { Metadata } from "next";
import GameRoom from "@/components/games/GameRoom";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Games",
  description: "Four free games for kids from Bubble Bites: Bubble Pop, Snack Match, Choco Catch and Count to 10. No sign-up and nothing to download.",
  alternates: { canonical: "/games" },
};

export default function GamesPage() {
  return (
    <>
      <PageHero title="Playtime!" intro="Four quick games for snack breaks, car rides and waiting for dinner. Pick one and go." image="/images/clay/mascot.webp" world="#C9EEDF" />
      <div className="section !pb-[var(--gap)] max-sm:!px-4">
        <GameRoom />
        <div className="mx-auto mt-[calc(var(--gap)/2)] max-w-2xl text-lg leading-relaxed">
          <h2 className="title-sm">For grown-ups</h2>
          <p className="mt-3">The games are free, with no sign-up and nothing to buy inside them. Best scores are saved only on this device.</p>
        </div>
      </div>
    </>
  );
}

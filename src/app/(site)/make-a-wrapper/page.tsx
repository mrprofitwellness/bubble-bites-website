import WrapperMaker from "@/components/play/WrapperMaker";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import { breadcrumb, seo } from "@/lib/seo";

export const metadata = seo({
  title: "Design Your Own Chocolate Wrapper | Bubble Bites",
  description: "A free drawing game for kids. Put your name on a chocolate wrapper, pick the colours, add stickers and save the picture. No sign-up.",
  path: "/make-a-wrapper",
});

export default function MakeAWrapperPage() {
  return (
    <>
      <JsonLd data={breadcrumb("Make a wrapper", "/make-a-wrapper")} />
      <PageHero title="Make your own wrapper" intro="You're the boss of the chocolate factory now. What does your bar look like?" top="#46302a" bottom="var(--sun)" />
      <div className="section !pb-[var(--gap)]">
        <WrapperMaker />
        <div className="mx-auto mt-[calc(var(--gap)/2)] max-w-7xl text-lg leading-relaxed">
          <h2 className="title-sm">For grown-ups</h2>
          <p className="mt-3 max-w-2xl">This is a drawing game. The picture is made on your own device and nothing is sent to us. We don&apos;t print or sell these wrappers. If you share the picture, a nickname is safer than a full name.</p>
        </div>
      </div>
    </>
  );
}

import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/ui/PageHero";
import { brandInfo } from "@/data/products";
import { breadcrumb, seo } from "@/lib/seo";

export const metadata = seo({
  title: "Privacy | Bubble Bites",
  description: "What this website stores, what it doesn't, and what happens when you email or call Bubble Bites.",
  path: "/privacy",
});

const parts = [
  { title: "What stays on your device", text: "The bars in your box, your best game scores and the characters you have found are saved in your own browser, so they are still there next time. They are not sent to us. Clearing your browser data for this site removes them." },
  { title: "What we don't use", text: "There are no accounts, adverts from other companies, tracking cookies or analytics on this website. The games don't ask for your details. Make your own wrapper has a space for a first name or nickname: it is only used to draw the picture on your device, and it is gone when you leave the page." },
  { title: "When you email or call us", text: "Your order goes through your own email app or phone, so we receive what you choose to tell us, such as your name, city and PIN code. We use it to reply to you and handle your order." },
  { title: "Children", text: "Children can look around and play without telling us anything about themselves. Orders, emails and calls should come from a parent or another adult. If a child has sent us their details, tell us and we will delete them." },
  { title: "Hosting", text: "The website runs on Vercel. Like any web host, it handles technical details such as your IP address in order to show you the page and keep the site secure." },
];

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumb("Privacy", "/privacy")} />
      <PageHero title="Your privacy, kept simple" intro="We sell chocolate, not data. Here is what this website stores and what it doesn't." image="/images/real/mascot-point.webp" top="var(--teal)" bottom="var(--sky)" />
      <div className="section">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl space-y-10">
            {parts.map((p) => (
              <section key={p.title}>
                <h2 className="title-sm">{p.title}</h2>
                <p className="mt-3 text-lg leading-relaxed">{p.text}</p>
              </section>
            ))}
            <section>
              <h2 className="title-sm">Ask us</h2>
              <p className="mt-3 text-lg leading-relaxed">
                To ask what we hold about you, to correct it, to have it deleted, or to complain about how we handled it, write to <a href={`mailto:${brandInfo.email}`} className="font-bold underline underline-offset-4">{brandInfo.email}</a>.
              </p>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}

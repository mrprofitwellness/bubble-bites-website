import type { Metadata } from "next";

// These pages exist to be screen-recorded for social media, so keep them out of search.
export const metadata: Metadata = {
  title: "Reel",
  robots: { index: false, follow: false },
};

export default function ReelLayout({ children }: { children: React.ReactNode }) {
  return children;
}

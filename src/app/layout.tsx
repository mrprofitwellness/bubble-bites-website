import type { Metadata, Viewport } from "next";
import { Figtree, Lilita_One, Playfair_Display } from "next/font/google";
import JsonLd from "@/components/ui/JsonLd";
import { seo, siteUrl } from "@/lib/seo";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  display: "swap",
});

const lilita = Lilita_One({
  variable: "--font-lilita",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  preload: false, // only used by /reel
});

export const viewport: Viewport = {
  themeColor: "#F26A26",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...seo({
    title: "Bubble Bites: Sugar-Free Chocolate Bars for Kids",
    description: "Sugar-free 13g dark chocolate bars for kids in Orange, Hazelnut and Dark Chocolate. 0g sugar, made in India. A brand by Mr. Pro-Fit Wellness. Build your box.",
    path: "/",
  }),
  authors: [{ name: "Mr. Pro-Fit Wellness", url: "https://mrprofitwellness.com" }],
  creator: "Mr. Pro-Fit Wellness",
  publisher: "Mr. Pro-Fit Wellness",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180" },
    ],
  },
  category: "Food & Beverage",
};

// Who we are, for search engines. The two companies are linked by @id on every page.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "Bubble Bites",
      alternateName: ["Bubble Bites Kids", "Bubble Bites by Mr. Pro-Fit Wellness"],
      url: `${siteUrl}/`,
      inLanguage: "en-IN",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Bubble Bites",
      url: `${siteUrl}/`,
      logo: `${siteUrl}/icon-512.png`,
      description: "Sugar-free chocolate bars for kids, made in India. A brand by Mr. Pro-Fit Wellness.",
      slogan: "Snack Smart. Play Hard.",
      parentOrganization: { "@id": "https://mrprofitwellness.com/#organization" },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+91-92271-81401",
        email: "info@mrprofitwellness.com",
        contactType: "customer service",
        areaServed: "IN",
      },
    },
    {
      "@type": "Organization",
      "@id": "https://mrprofitwellness.com/#organization",
      name: "Mr. Pro-Fit Wellness",
      alternateName: "Mr Profit Wellness",
      url: "https://mrprofitwellness.com",
      brand: { "@type": "Brand", name: "Bubble Bites", url: `${siteUrl}/` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth">
      <head>
        <JsonLd data={jsonLd} />
      </head>
      <body className={`${figtree.variable} ${lilita.variable} ${playfair.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}

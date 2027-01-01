import type { Metadata } from "next";

export const siteUrl = "https://bubblebiteskids.com";

const image = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "The Bubble Bites chocolate mascot popping up behind Orange, Hazelnut and Dark Chocolate bars",
};

/** Search and share tags for one page. `title` is used as written, so keep it under about 60 characters. */
export function seo({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_IN", siteName: "Bubble Bites", url: path, title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

/** A guide written by us */
export const article = (headline: string, description: string, path: string, published: string, modified: string) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline,
  description,
  inLanguage: "en-IN",
  datePublished: published,
  dateModified: modified,
  image: `${siteUrl}/og-image.png`,
  mainEntityOfPage: siteUrl + path,
  author: { "@id": `${siteUrl}/#organization` },
  publisher: { "@id": `${siteUrl}/#organization` },
});

/** Tells search engines where a page sits: Home > page */
export const breadcrumb = (name: string, path: string) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Bubble Bites", item: siteUrl },
    { "@type": "ListItem", position: 2, name, item: siteUrl + path },
  ],
});

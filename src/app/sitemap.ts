import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", ...products.map((p) => `/flavours/${p.id}`), "/sugar-free-chocolate-for-kids", "/ingredients", "/parents", "/snack-ideas", "/games", "/make-a-wrapper", "/our-story", "/privacy"];
  return pages.map((p) => ({ url: siteUrl + p }));
}

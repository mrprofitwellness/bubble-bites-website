import type { MetadataRoute } from "next";
import { products } from "@/data/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", ...products.map((p) => `/flavours/${p.id}`), "/ingredients", "/parents", "/snack-ideas", "/games", "/our-story"];
  return pages.map((p) => ({ url: `https://bubblebiteskids.com${p}`, lastModified: new Date(), priority: p === "" ? 1 : 0.7 }));
}

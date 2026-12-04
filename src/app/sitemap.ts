import type { MetadataRoute } from "next";
import { listings, neighborhoods } from "@/lib/data";

const base = (process.env.NEXT_PUBLIC_SITE_URL || "https://havenrowrealty.com").replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/listings", "/neighborhoods", "/buyers", "/affordability", "/sell", "/about", "/contact", "/privacy"];
  return [
    ...pages.map((p) => ({ url: `${base}${p}`, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.8 })),
    ...listings.map((l) => ({ url: `${base}/listings/${l.slug}`, changeFrequency: "daily" as const, priority: 0.7 })),
    ...neighborhoods.map((n) => ({ url: `${base}/neighborhoods/${n.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}

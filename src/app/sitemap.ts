import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { listings } from "@/data/listings";

export default function sitemap(): MetadataRoute.Sitemap {
  if (siteConfig.demoMode) {
    return [];
  }

  const base = siteConfig.siteUrl.replace(/\/+$/, "");
  if (!base) {
    return [];
  }

  return [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/listings`, changeFrequency: "weekly", priority: 0.9 },
    ...listings.map((listing) => ({
      url: `${base}/listings/${listing.id}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}

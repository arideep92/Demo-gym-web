import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.seo.siteUrl;

  return [
    {
      url: baseUrl,
      lastModified: new Date("2026-12-01T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}

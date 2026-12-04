// app/sitemap.ts
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://rangamudunkotuwa.vercel.app").replace(/\/$/, "");
  const lastModified = new Date("2026-04-06");

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/class`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];
}
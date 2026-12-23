import type { MetadataRoute } from "next";
import { profile, projects } from "@/data/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: profile.siteUrl, changeFrequency: "monthly", priority: 1 },
    ...projects.map(({ slug }) => ({ url: `${profile.siteUrl}/work/${slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}

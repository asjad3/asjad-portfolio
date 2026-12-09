import type { MetadataRoute } from "next";
import { cases } from "@/content/cases";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(site.updated);
  return [
    { url: site.url, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/about`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    ...cases.map((c) => ({ url: `${site.url}/work/${c.slug}`, lastModified, changeFrequency: "yearly" as const, priority: 0.8 })),
    { url: `${site.url}${site.resume}`, lastModified, changeFrequency: "monthly", priority: 0.7 },
  ];
}

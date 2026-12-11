import type { MetadataRoute } from "next";
import { getNews } from "@/lib/clara";
import { disciplines, site } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const work = await getNews();
  return [
    { url: `${site.url}/`, changeFrequency: "weekly", priority: 1 },
    ...disciplines.map((d) => ({ url: `${site.url}/${d.slug}`, changeFrequency: "monthly" as const, priority: 0.9 })),
    { url: `${site.url}/work`, changeFrequency: "weekly", priority: 0.7 },
    ...work.map((w) => ({
      url: `${site.url}/nieuws/${w.slug}`,
      lastModified: w.published_at ? new Date(w.published_at) : undefined,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}

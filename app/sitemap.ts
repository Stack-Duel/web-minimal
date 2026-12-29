import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { getProblemSlugs } from "@/features/problems/api/get-problem-slugs";
import { links } from "@/shared/links";
import { absoluteUrl } from "@/shared/seo/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const slugs = await getProblemSlugs().catch(() => []);

  return [
    { url: absoluteUrl(links.home), changeFrequency: "daily", priority: 1 },
    {
      url: absoluteUrl(links.problems),
      changeFrequency: "daily",
      priority: 0.9,
    },
    ...slugs.map((slug) => ({
      url: absoluteUrl(links.problem(slug)),
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
  ];
}

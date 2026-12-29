import type { MetadataRoute } from "next";
import { links } from "@/shared/links";
import { absoluteUrl } from "@/shared/seo/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/auth", links.welcome, links.settings],
    },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}

import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/shared/seo/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/auth", "/welcome", "/settings"],
    },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}

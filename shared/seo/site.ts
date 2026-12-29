import "server-only";
import { env } from "@/shared/env";

export const site = {
  name: "Stack Duel",
  title: "Stack Duel - Real-Time Coding Duels",
  description:
    "Stack Duel is an online competitive coding platform. Battle other developers head-to-head or solo, get instant results, and track your progress.",
  url: env.APP_BASE_URL,
};

export const openGraph = {
  type: "website",
  siteName: site.name,
  locale: "en_US",
  images: "/opengraph-image",
};

export const absoluteUrl = (path: string) => new URL(path, site.url).href;

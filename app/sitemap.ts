import type { MetadataRoute } from "next";
import { routing, SITE_URL } from "@/i18n/routing";

export const dynamic = "force-static";

const PATHS = ["", "/menu", "/about", "/gallery", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  for (const locale of routing.locales) {
    for (const path of PATHS) {
      entries.push({
        url: `${SITE_URL}/${locale}${path}`,
        lastModified: new Date("2026-12-05"),
        changeFrequency: "weekly",
        priority: path === "" ? 1 : 0.8,
        alternates: {
          languages: {
            en: `${SITE_URL}/en${path}`,
            vi: `${SITE_URL}/vi${path}`,
            "x-default": `${SITE_URL}/en${path}`,
          },
        },
      });
    }
  }
  return entries;
}

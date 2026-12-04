import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "vi"],
  defaultLocale: "en",
  localePrefix: "always",
});

export type Locale = (typeof routing.locales)[number];

/** Site URL used for canonical / hreflang / sitemap (GitHub Pages). */
export const SITE_URL =
  "https://phanthequanghuy04-png.github.io/multilingual-demo";

/** Must match `basePath` in next.config.ts. Plain <img> tags (which
 * next/image doesn't rewrite) need this prefix; next/image and Link
 * add it automatically. */
export const BASE_PATH = "/multilingual-demo";

export const LOCALE_META: Record<
  Locale,
  { ogLocale: string; htmlLang: string }
> = {
  en: { ogLocale: "en_US", htmlLang: "en" },
  vi: { ogLocale: "vi_VN", htmlLang: "vi" },
};

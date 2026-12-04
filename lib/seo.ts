import type { Metadata } from "next";
import { routing, SITE_URL, LOCALE_META, type Locale } from "@/i18n/routing";

/** Full hreflang set (reciprocal + x-default) and self-canonical for a page. */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  image,
}: {
  locale: Locale;
  /** Path without locale prefix, e.g. "/menu" or "" for home. */
  path: string;
  title: string;
  description: string;
  image?: string;
}): Metadata {
  const languages: Record<string, string> = {};
  for (const loc of routing.locales) {
    languages[loc] = `${SITE_URL}/${loc}${path}`;
  }
  languages["x-default"] = `${SITE_URL}/en${path}`;

  return {
    title,
    description,
    alternates: {
      canonical: `${SITE_URL}/${locale}${path}`,
      languages,
    },
    openGraph: {
      title,
      description,
      locale: LOCALE_META[locale].ogLocale,
      type: "website",
      url: `${SITE_URL}/${locale}${path}`,
      images: image
        ? [{ url: `${SITE_URL}${image}`, width: 1600, height: 1067 }]
        : undefined,
    },
  };
}

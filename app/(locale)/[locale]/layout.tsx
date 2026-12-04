import type { ReactNode } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing, SITE_URL, LOCALE_META, type Locale } from "@/i18n/routing";
import Header, { type NavLabels } from "@/components/Header";
import Footer from "@/components/Footer";
import { Be_Vietnam_Pro, Playfair_Display } from "next/font/google";
import "../../globals.css";

const sans = Be_Vietnam_Pro({
  variable: "--font-sans",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
});

const display = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin", "vietnamese"],
  weight: ["700"],
});

// RTL-ready: dir is derived from the locale. No RTL locale is added yet
// (no verified translation), so today this is always "ltr" — adding an
// RTL locale later is a one-line change to routing.ts + messages.
const RTL_LOCALES: readonly string[] = ["ar", "he", "fa", "ur"];

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Home" });
  const languages: Record<string, string> = {};
  for (const loc of routing.locales) {
    languages[loc] = `${SITE_URL}/${loc}/`;
  }
  languages["x-default"] = `${SITE_URL}/en/`;
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: `Hue Riverside Cafe — ${t("heroTitle")}`,
      template: "%s | Hue Riverside Cafe",
    },
    description: t("heroSubtitle"),
    alternates: {
      canonical: `${SITE_URL}/${locale}/`,
      languages,
    },
    openGraph: {
      title: `Hue Riverside Cafe — ${t("heroTitle")}`,
      description: t("heroSubtitle"),
      locale: LOCALE_META[locale as Locale].ogLocale,
      type: "website",
      url: `${SITE_URL}/${locale}/`,
      images: [{ url: `${SITE_URL}/images/hero-coffee.jpg`, width: 1600, height: 1067 }],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);
  const tCommon = await getTranslations({ locale, namespace: "Common" });
  const tNav = await getTranslations({ locale, namespace: "Nav" });
  const dir = RTL_LOCALES.includes(locale) ? "rtl" : "ltr";
  // Nav strings are resolved here (server) and passed to the client Header
  // as props — no next-intl client provider, so no i18n runtime ships to
  // the browser. Server components keep using next-intl/server.
  const navLabels: NavLabels = {
    brand: tNav("brand"),
    home: tNav("home"),
    menu: tNav("menu"),
    about: tNav("about"),
    gallery: tNav("gallery"),
    contact: tNav("contact"),
    bookTable: tNav("bookTable"),
    openMenu: tNav("openMenu"),
    closeMenu: tNav("closeMenu"),
    switcherLabel: tNav("switcherLabel"),
  };

  // This is a root layout (one per route group): it renders <html>/<body>
  // itself, so <html lang> is correct per locale and no duplicate tags
  // are produced. See app/layout.tsx for the bare `/` page's own root.
  return (
    <html lang={LOCALE_META[locale as Locale].htmlLang} dir={dir}>
      <body
        className={`${sans.variable} ${display.variable} flex min-h-screen flex-col`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-coffee-800 focus:px-4 focus:py-2 focus:text-white"
        >
          {tCommon("skipToContent")}
        </a>
        <Header labels={navLabels} locale={locale as Locale} />
        <main id="main-content" className="grow">
          {children}
        </main>
        <Footer locale={locale as Locale} />
      </body>
    </html>
  );
}

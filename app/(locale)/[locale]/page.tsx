import Image from "next/image";
import Link from "next/link";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";
import { formatPrice } from "@/lib/format";
import { BASE_PATH, type Locale } from "@/i18n/routing";
import { MENU_ITEMS } from "@/data/menu";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Home" });
  return pageMetadata({
    locale: locale as Locale,
    path: "",
    title: `Hue Riverside Cafe — ${t("heroTitle")}`,
    description: t("heroSubtitle"),
    image: "/images/hero-coffee.jpg",
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Home");
  const loc = locale as Locale;

  const highlights = [
    { icon: "☕", title: t("highlight1Title"), text: t("highlight1Text") },
    { icon: "🌊", title: t("highlight2Title"), text: t("highlight2Text") },
    { icon: "🛏️", title: t("highlight3Title"), text: t("highlight3Text") },
  ];

  return (
    <>
      {/* Hero — <picture> serves WebP (62 KB on phones) with the JPG as
          fallback; plain <img> with srcSet so phones get the 800px file
          (next/image is unoptimized in the static export and would serve
          the 1200px file to every viewport). fetchpriority=high: this is
          the LCP element. */}
      <section className="relative">
        <picture>
          <source
            type="image/webp"
            srcSet={`${BASE_PATH}/images/hero-coffee-800.webp 800w, ${BASE_PATH}/images/hero-coffee.webp 1200w`}
            sizes="100vw"
          />
          <img
            src={`${BASE_PATH}/images/hero-coffee.jpg`}
            srcSet={`${BASE_PATH}/images/hero-coffee-800.jpg 800w, ${BASE_PATH}/images/hero-coffee.jpg 1200w`}
            sizes="100vw"
            alt={t("heroTitle")}
            width={1200}
            height={800}
            fetchPriority="high"
            className="h-[420px] w-full object-cover sm:h-[520px]"
          />
        </picture>
        <div className="absolute inset-0 bg-coffee-900/55" />
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <h1 className="max-w-2xl text-4xl font-bold leading-tight text-white sm:text-5xl">
              {t("heroTitle")}
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-cream-100">
              {t("heroSubtitle")}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={`/${loc}/menu/`}
                className="min-h-12 rounded-full bg-cream-50 px-6 py-3 font-bold text-coffee-900 transition hover:bg-white"
              >
                {t("heroCtaMenu")}
              </Link>
              <Link
                href={`/${loc}/contact/`}
                className="min-h-12 rounded-full border-2 border-cream-50 px-6 py-3 font-bold text-white transition hover:bg-white/10"
              >
                {t("heroCtaBook")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold text-coffee-900">
              {t("welcomeTitle")}
            </h2>
            <p className="mt-4 leading-relaxed text-coffee-700">
              {t("welcomeText")}
            </p>
          </div>
          <Image
            src={`${BASE_PATH}/images/interior.webp`}
            alt={t("welcomeTitle")}
            width={1200}
            height={823}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="h-72 w-full rounded-2xl object-cover"
          />
        </div>
      </section>

      {/* Highlights */}
      <section className="bg-cream-100">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-14 sm:px-6 md:grid-cols-3">
          {highlights.map((h) => (
            <article
              key={h.title}
              className="rounded-2xl bg-white p-6 shadow-sm"
            >
              <p className="text-3xl" aria-hidden="true">
                {h.icon}
              </p>
              <h3 className="mt-3 text-xl font-bold text-coffee-900">
                {h.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-coffee-700">
                {h.text}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Menu preview */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-3xl font-bold text-coffee-900">
          {t("menuPreviewTitle")}
        </h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-coffee-700">
          {t("menuPreviewText")}
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MENU_ITEMS.filter((i) => i.popular)
            .slice(0, 4)
            .map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-coffee-100 bg-white p-5"
              >
                <h3 className="font-bold text-coffee-900">
                  {item.name[loc]}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-coffee-700">
                  {item.description[loc]}
                </p>
                <p className="mt-3 font-bold text-coffee-800">
                  {formatPrice(item.priceVnd, loc)}
                </p>
              </article>
            ))}
        </div>
        <Link
          href={`/${loc}/menu/`}
          className="mt-7 inline-block min-h-12 rounded-full bg-coffee-800 px-6 py-3 font-bold text-white transition hover:bg-coffee-700"
        >
          {t("menuPreviewCta")}
        </Link>
      </section>

      {/* Testimonials */}
      <section className="bg-coffee-800 text-cream-50">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="text-3xl font-bold">{t("testimonialTitle")}</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {[
              { text: t("testimonial1Text"), author: t("testimonial1Author") },
              { text: t("testimonial2Text"), author: t("testimonial2Author") },
            ].map((quote) => (
              <figure
                key={quote.author}
                className="rounded-2xl bg-coffee-900 p-6"
              >
                <blockquote className="leading-relaxed text-cream-100">
                  “{quote.text}”
                </blockquote>
                <figcaption className="mt-4 text-sm font-bold text-coffee-300">
                  — {quote.author}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Hours + visit */}
      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-14 sm:px-6 md:grid-cols-2">
        <div className="rounded-2xl border border-coffee-100 bg-white p-6">
          <h2 className="text-2xl font-bold text-coffee-900">
            {t("hoursTitle")}
          </h2>
          <dl className="mt-4 space-y-2 text-coffee-700">
            <div className="flex justify-between gap-4">
              <dt>{t("hoursWeekday")}</dt>
              <dd className="font-bold text-coffee-900">
                {t("hoursWeekdayTime")}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>{t("hoursWeekend")}</dt>
              <dd className="font-bold text-coffee-900">
                {t("hoursWeekendTime")}
              </dd>
            </div>
          </dl>
        </div>
        <div className="rounded-2xl bg-leaf-700 p-6 text-white">
          <h2 className="text-2xl font-bold">{t("visitTitle")}</h2>
          <p className="mt-3 leading-relaxed">{t("visitText")}</p>
          <Link
            href={`/${loc}/contact/`}
            className="mt-5 inline-block min-h-12 rounded-full bg-white px-6 py-3 font-bold text-leaf-700 transition hover:bg-cream-100"
          >
            {t("visitCta")}
          </Link>
        </div>
      </section>
    </>
  );
}

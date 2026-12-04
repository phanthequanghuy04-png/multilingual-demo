import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";
import { BASE_PATH, type Locale } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Gallery" });
  return pageMetadata({
    locale: locale as Locale,
    path: "/gallery",
    title: `Hue Riverside Cafe — ${t("title")}`,
    description: t("subtitle"),
    image: "/images/interior.jpg",
  });
}

const PHOTOS = [
  { src: `${BASE_PATH}/images/interior.webp`, caption: "caption2" },
  { src: `${BASE_PATH}/images/cafe-people.webp`, caption: "caption3" },
  { src: `${BASE_PATH}/images/counter.webp`, caption: "caption4" },
  { src: `${BASE_PATH}/images/cafe-window.webp`, caption: "caption5" },
  { src: `${BASE_PATH}/images/storefront.webp`, caption: "caption6" },
  { src: `${BASE_PATH}/images/dining.webp`, caption: "caption7" },
  { src: `${BASE_PATH}/images/latte.webp`, caption: "caption8" },
  { src: `${BASE_PATH}/images/hero-coffee.webp`, caption: "caption1" },
] as const;

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Gallery");

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="text-4xl font-bold text-coffee-900">{t("title")}</h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-coffee-700">
        {t("subtitle")}
      </p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PHOTOS.map((photo) => (
          <figure
            key={photo.src}
            className="overflow-hidden rounded-2xl bg-white shadow-sm"
          >
            <Image
              src={photo.src}
              alt={t(photo.caption)}
              width={1600}
              height={1067}
              className="h-60 w-full object-cover"
            />
            <figcaption className="px-4 py-3 text-sm font-normal text-coffee-800">
              {t(photo.caption)}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

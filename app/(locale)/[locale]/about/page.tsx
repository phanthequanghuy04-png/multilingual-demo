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
  const t = await getTranslations({ locale, namespace: "About" });
  return pageMetadata({
    locale: locale as Locale,
    path: "/about",
    title: `Hue Riverside Cafe — ${t("title")}`,
    description: t("subtitle"),
    image: "/images/cafe-people.jpg",
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("About");

  const values = [
    { title: t("value1Title"), text: t("value1Text") },
    { title: t("value2Title"), text: t("value2Text") },
    { title: t("value3Title"), text: t("value3Text") },
  ];
  const events = [
    { year: t("event1Year"), title: t("event1Title"), text: t("event1Text") },
    { year: t("event2Year"), title: t("event2Title"), text: t("event2Text") },
    { year: t("event3Year"), title: t("event3Title"), text: t("event3Text") },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="text-4xl font-bold text-coffee-900">{t("title")}</h1>
      <p className="mt-3 max-w-2xl text-lg leading-relaxed text-coffee-700">
        {t("subtitle")}
      </p>

      <div className="mt-10 grid items-start gap-8 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold text-coffee-900">
            {t("storyTitle")}
          </h2>
          <p className="mt-4 leading-relaxed text-coffee-700">{t("storyP1")}</p>
          <p className="mt-4 leading-relaxed text-coffee-700">{t("storyP2")}</p>
          <p className="mt-4 leading-relaxed text-coffee-700">{t("storyP3")}</p>
        </div>
        <Image
          src={`${BASE_PATH}/images/cafe-people.jpg`}
          alt={t("storyTitle")}
          width={1600}
          height={1067}
          className="h-80 w-full rounded-2xl object-cover"
        />
      </div>

      <section className="mt-14">
        <h2 className="text-2xl font-bold text-coffee-900">
          {t("valuesTitle")}
        </h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {values.map((v) => (
            <article
              key={v.title}
              className="rounded-2xl border border-coffee-100 bg-white p-6"
            >
              <h3 className="text-lg font-bold text-coffee-900">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-coffee-700">
                {v.text}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-bold text-coffee-900">
          {t("timelineTitle")}
        </h2>
        <ol className="mt-6 space-y-6 border-s-2 border-coffee-300 ps-6">
          {events.map((e) => (
            <li key={e.year} className="relative">
              <span
                aria-hidden="true"
                className="absolute -start-[33px] top-1 h-4 w-4 rounded-full border-2 border-coffee-700 bg-cream-50"
              />
              <p className="text-sm font-bold text-leaf-700">{e.year}</p>
              <h3 className="mt-1 text-lg font-bold text-coffee-900">
                {e.title}
              </h3>
              <p className="mt-1 leading-relaxed text-coffee-700">{e.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-14 rounded-2xl bg-cream-100 p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-coffee-900">
          {t("teamTitle")}
        </h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-coffee-700">
          {t("teamText")}
        </p>
      </section>
    </div>
  );
}

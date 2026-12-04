import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";
import type { Locale } from "@/i18n/routing";
import BookingForm from "@/components/BookingForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Contact" });
  return pageMetadata({
    locale: locale as Locale,
    path: "/contact",
    title: `Hue Riverside Cafe — ${t("title")}`,
    description: t("subtitle"),
    image: "/images/storefront.jpg",
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Contact");

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="text-4xl font-bold text-coffee-900">{t("title")}</h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-coffee-700">
        {t("subtitle")}
      </p>

      <div className="mt-10 grid items-start gap-8 lg:grid-cols-5">
        <aside className="rounded-2xl border border-coffee-100 bg-white p-6 lg:col-span-2">
          <h2 className="text-2xl font-bold text-coffee-900">
            {t("infoTitle")}
          </h2>
          <dl className="mt-5 space-y-4 text-coffee-700">
            <div>
              <dt className="text-sm font-semibold text-coffee-900">
                {t("addressLabel")}
              </dt>
              <dd className="mt-1">{t("address")}</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-coffee-900">
                {t("phoneLabel")}
              </dt>
              <dd className="mt-1">
                <a href="tel:+842341234567" className="underline underline-offset-4">
                  {t("phone")}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-coffee-900">
                {t("emailLabel")}
              </dt>
              <dd className="mt-1">
                <a
                  href="mailto:hello@hueriverside.example"
                  className="underline underline-offset-4"
                >
                  {t("email")}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-coffee-900">
                {t("hoursLabel")}
              </dt>
              <dd className="mt-1">{t("hours")}</dd>
            </div>
          </dl>
        </aside>

        <div className="lg:col-span-3">
          <BookingForm />
        </div>
      </div>
    </div>
  );
}

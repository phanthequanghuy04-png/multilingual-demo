import { useTranslations } from "next-intl";
import Link from "next/link";
import type { Locale } from "@/i18n/routing";

export default function Footer({ locale }: { locale: Locale }) {
  const t = useTranslations("Footer");
  const nav = useTranslations("Nav");

  return (
    <footer className="bg-coffee-900 text-cream-100">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-display text-xl font-bold">{nav("brand")}</p>
          <p className="mt-3 text-sm leading-relaxed text-cream-200">
            {t("about")}
          </p>
          <p className="mt-4 text-xs leading-relaxed text-coffee-300">
            {t("demoNote")}
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide">
            {t("quickLinks")}
          </h2>
          <ul className="mt-3 space-y-2 text-sm">
            {(
              ["home", "menu", "about", "gallery", "contact"] as const
            ).map((key) => (
              <li key={key}>
                <Link
                  href={key === "home" ? `/${locale}/` : `/${locale}/${key}/`}
                  className="text-cream-200 underline-offset-4 hover:underline"
                >
                  {nav(key)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide">
            {t("contact")}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-cream-200">
            12 Le Loi Street, Hue, Vietnam
            <br />
            +84 234 123 4567
            <br />
            hello@hueriverside.example
          </p>
          <h2 className="mt-6 text-sm font-semibold uppercase tracking-wide">
            {t("hours")}
          </h2>
          <p className="mt-3 text-sm text-cream-200">{t("hoursText")}</p>
        </div>
      </div>
      <div className="border-t border-coffee-800">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs text-coffee-300 sm:px-6">
          <p>{t("copyright")}</p>
          <p>{t("credits")}</p>
        </div>
      </div>
    </footer>
  );
}

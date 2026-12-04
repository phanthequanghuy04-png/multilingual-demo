import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";
import { formatPrice, formatPriceSecondary } from "@/lib/format";
import type { Locale } from "@/i18n/routing";
import { MENU_ITEMS, MENU_CATEGORIES, type MenuCategory } from "@/data/menu";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Menu" });
  return pageMetadata({
    locale: locale as Locale,
    path: "/menu",
    title: `Hue Riverside Cafe — ${t("title")}`,
    description: t("subtitle"),
    image: "/images/counter.jpg",
  });
}

const CATEGORY_KEYS: Record<MenuCategory, { title: string; desc: string }> = {
  coffee: { title: "catCoffee", desc: "catCoffeeDesc" },
  tea: { title: "catTea", desc: "catTeaDesc" },
  food: { title: "catFood", desc: "catFoodDesc" },
  dessert: { title: "catDessert", desc: "catDessertDesc" },
};

export default async function MenuPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Menu");
  const loc = locale as Locale;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="text-4xl font-bold text-coffee-900">{t("title")}</h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-coffee-700">
        {t("subtitle")}
      </p>
      <p className="mt-2 text-sm text-coffee-500">
        {loc === "vi" ? t("currencyNoteVi") : t("currencyNoteEn")}
      </p>

      {MENU_CATEGORIES.map((cat) => {
        const items = MENU_ITEMS.filter((i) => i.category === cat);
        return (
          <section key={cat} className="mt-12">
            <h2 className="text-2xl font-bold text-coffee-900">
              {t(CATEGORY_KEYS[cat].title)}
            </h2>
            <p className="mt-1 text-sm text-coffee-500">
              {t(CATEGORY_KEYS[cat].desc)}
            </p>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {items.map((item) => {
                const secondary = formatPriceSecondary(item.priceVnd, loc);
                return (
                  <li
                    key={item.id}
                    className="flex items-start justify-between gap-4 rounded-2xl border border-coffee-100 bg-white p-5"
                  >
                    <div className="min-w-0">
                      <h3 className="font-bold text-coffee-900">
                        {item.name[loc]}
                        {item.popular && (
                          <span className="ms-2 rounded-full bg-leaf-700 px-2.5 py-0.5 align-middle text-xs font-semibold text-white">
                            {t("popular")}
                          </span>
                        )}
                        {item.vegetarian && (
                          <span className="ms-2 rounded-full bg-cream-100 px-2.5 py-0.5 align-middle text-xs font-semibold text-coffee-700">
                            {t("veg")}
                          </span>
                        )}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-coffee-700">
                        {item.description[loc]}
                      </p>
                    </div>
                    <p className="shrink-0 text-end font-bold text-coffee-800">
                      {formatPrice(item.priceVnd, loc)}
                      {secondary && (
                        <span className="block text-xs font-normal text-coffee-500">
                          {secondary}
                        </span>
                      )}
                    </p>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

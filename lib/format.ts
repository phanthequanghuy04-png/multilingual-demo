import type { Locale } from "@/i18n/routing";

/** Fixed demo rate: 25,000 VND = 1 USD. */
export const VND_PER_USD = 25000;

/** Format a VND price for the given locale.
 *  - vi: "45.000 ₫"
 *  - en: "$1.80" (with the VND amount available via formatPriceSecondary)
 */
export function formatPrice(vnd: number, locale: Locale): string {
  if (locale === "vi") {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      maximumFractionDigits: 0,
    }).format(vnd);
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(vnd / VND_PER_USD);
}

/** Secondary price shown next to the main price on the EN menu. */
export function formatPriceSecondary(vnd: number, locale: Locale): string {
  if (locale === "vi") return "";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(vnd);
}

export function formatDate(date: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "vi" ? "vi-VN" : "en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Ho_Chi_Minh",
  }).format(date);
}

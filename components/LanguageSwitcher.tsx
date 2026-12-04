"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";

const LABELS: Record<Locale, string> = {
  en: "English",
  vi: "Tiếng Việt",
};

export default function LanguageSwitcher({ label }: { label: string }) {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  function switchTo(next: Locale) {
    // Persist the choice so the proxy (and the root redirect) can reuse it.
    document.cookie = `NEXT_LOCALE=${next}; path=/; max-age=31536000; SameSite=Lax`;
    setOpen(false);
    // Keeps the current page: /en/about -> /vi/about
    router.replace(pathname, { locale: next });
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={label}
        className="flex min-h-11 items-center gap-2 rounded-full border border-coffee-300 bg-white/80 px-4 py-2 text-sm font-medium text-coffee-800 transition hover:bg-white"
      >
        <span aria-hidden="true">🌐</span>
        <span>{LABELS[locale]}</span>
        <span aria-hidden="true" className="text-xs">
          {open ? "▲" : "▼"}
        </span>
      </button>
      {open && (
        <ul
          role="listbox"
          aria-label={label}
          className="absolute end-0 top-full z-50 mt-2 w-44 overflow-hidden rounded-xl border border-coffee-100 bg-white shadow-lg"
        >
          {routing.locales.map((loc) => (
            <li key={loc} role="option" aria-selected={loc === locale}>
              <button
                type="button"
                onClick={() => switchTo(loc)}
                className={`flex w-full items-center justify-between px-4 py-3 text-start text-sm transition hover:bg-cream-100 ${
                  loc === locale
                    ? "font-semibold text-coffee-800"
                    : "text-coffee-700"
                }`}
              >
                {LABELS[loc]}
                {loc === locale && <span aria-hidden="true">✓</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

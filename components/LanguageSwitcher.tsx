"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { BASE_PATH, routing, type Locale } from "@/i18n/routing";

const LABELS: Record<Locale, string> = {
  en: "English",
  vi: "Tiếng Việt",
};

// Plain links instead of next-intl's router: the switcher keeps the current
// page (/en/about -> /vi/about) with a normal navigation, and needs no
// next-intl client code at all. The cookie is still set so the server proxy
// (Vercel) and the bare-/ redirect can reuse the choice.
export default function LanguageSwitcher({
  label,
  locale,
}: {
  label: string;
  locale: Locale;
}) {
  const rawPath = usePathname();
  // usePathname returns the path without basePath but with the locale
  // prefix ("/en/about"). Strip an optional basePath first anyway.
  const rest =
    rawPath
      .replace(/^\/multilingual-demo/, "")
      .replace(/^\/(en|vi)(?=\/|$)/, "") || "/";
  const [open, setOpen] = useState(false);

  function onPick(next: Locale) {
    // Persist the choice so the proxy (and the root redirect) can reuse it.
    document.cookie = `NEXT_LOCALE=${next}; path=/; max-age=31536000; SameSite=Lax`;
    setOpen(false);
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
              <a
                href={`${BASE_PATH}/${loc}${rest}`}
                onClick={() => onPick(loc)}
                className={`flex w-full items-center justify-between px-4 py-3 text-start text-sm transition hover:bg-cream-100 ${
                  loc === locale
                    ? "font-semibold text-coffee-800"
                    : "text-coffee-700"
                }`}
              >
                {LABELS[loc]}
                {loc === locale && <span aria-hidden="true">✓</span>}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

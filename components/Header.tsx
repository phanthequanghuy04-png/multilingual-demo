"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LanguageSwitcher from "./LanguageSwitcher";
import type { Locale } from "@/i18n/routing";

// All Nav strings are resolved server-side (layout) and passed in as props,
// so this component needs no next-intl client code — the only client JS here
// is the mobile-menu toggle.
export interface NavLabels {
  brand: string;
  home: string;
  menu: string;
  about: string;
  gallery: string;
  contact: string;
  bookTable: string;
  openMenu: string;
  closeMenu: string;
  switcherLabel: string;
}

const NAV_KEYS = ["home", "menu", "about", "gallery", "contact"] as const;

// next/navigation's usePathname returns the path without basePath but with
// the locale prefix ("/en/about"). Strip an optional basePath first anyway,
// so this stays correct if that behaviour ever changes.
function stripLocalePrefix(pathname: string): string {
  const noBase = pathname.replace(/^\/multilingual-demo/, "");
  return noBase.replace(/^\/(en|vi)(?=\/|$)/, "") || "/";
}

export default function Header({
  labels,
  locale,
}: {
  labels: NavLabels;
  locale: Locale;
}) {
  const pathname = stripLocalePrefix(usePathname());
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-coffee-100 bg-cream-50/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href={`/${locale}/`} className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-coffee-800 text-lg text-cream-50"
          >
            ☕
          </span>
          <span className="font-display text-lg font-bold leading-tight text-coffee-900 sm:text-xl">
            {labels.brand}
          </span>
        </Link>

        <nav aria-label={labels.menu} className="hidden items-center gap-1 lg:flex">
          {NAV_KEYS.map((key) => {
            const href = key === "home" ? `/${locale}/` : `/${locale}/${key}/`;
            const active =
              pathname === (key === "home" ? "/" : `/${key}`) ||
              (key !== "home" && pathname.startsWith(`/${key}/`));
            return (
              <Link
                key={key}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-coffee-800 text-white"
                    : "text-coffee-700 hover:bg-cream-100"
                }`}
              >
                {labels[key]}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher label={labels.switcherLabel} locale={locale} />
          <Link
            href={`/${locale}/contact/`}
            className="hidden min-h-11 items-center rounded-full bg-leaf-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-leaf-500 sm:flex"
          >
            {labels.bookTable}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? labels.closeMenu : labels.openMenu}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-coffee-300 text-coffee-800 lg:hidden"
          >
            <span aria-hidden="true" className="text-xl">
              {open ? "✕" : "☰"}
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label={labels.menu}
          className="border-t border-coffee-100 px-4 pb-4 pt-2 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_KEYS.map((key) => {
              const href =
                key === "home" ? `/${locale}/` : `/${locale}/${key}/`;
              return (
                <li key={key}>
                  <Link
                    href={href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-3 font-medium text-coffee-800 hover:bg-cream-100"
                  >
                    {labels[key]}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                href={`/${locale}/contact/`}
                onClick={() => setOpen(false)}
                className="mt-2 block rounded-full bg-leaf-700 px-4 py-3 text-center font-semibold text-white"
              >
                {labels.bookTable}
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

# Hue Riverside Cafe — Bilingual Website (EN / VI)

> **Live demo:** https://phanthequanghuy04-png.github.io/multilingual-demo/
> Try it in English and in Vietnamese: [/en/](https://phanthequanghuy04-png.github.io/multilingual-demo/en/) · [/vi/](https://phanthequanghuy04-png.github.io/multilingual-demo/vi/)

A small fictional café & homestay in Hue, Vietnam — built as a **bilingual demo website** to show how a real small business site works in two languages. **This café does not exist.** It is a demo by **Quang Huy Phan**, Frontend Developer (React, TypeScript, Tailwind CSS, Node.js), Hue, Vietnam.

| English | Tiếng Việt |
| --- | --- |
| ![Homepage — English](docs/screenshots/01-home-en-desktop.png) | ![Trang chủ — Tiếng Việt](docs/screenshots/02-home-vi-desktop.png) |
| Homepage, desktop, EN | Trang chủ, desktop, VI |

## What this demo proves

| What | How it is proven here |
| --- | --- |
| Full translation, no hard-coded strings | 133 UI strings in `messages/en.json` + `messages/vi.json`; `npm run check-keys` fails the build if the key sets differ. No raw keys are visible anywhere. |
| Locale URLs | `/en/...` and `/vi/...` for every page (`localePrefix: "always"`). The language switcher keeps the current page: `/en/about` → `/vi/about`, and saves the choice in a cookie. |
| SEO per locale | Translated `<title>`, description and Open Graph tags, `og:locale` `en_US` / `vi_VN`, full hreflang set (EN + VI + `x-default`, reciprocal), each locale canonical to itself, sitemap listing both URLs for all 5 pages. |
| Locale-correct formatting | Prices: VI shows `45.000 ₫`, EN shows `$1.80` (45,000 VND in brackets) — `Intl.NumberFormat`. Dates use `Intl.DateTimeFormat`. |
| Booking form in both languages | Validation messages, placeholders and the confirmation are all translated; plural rules use ICU MessageFormat (`1 guest` / `2 guests` / `2 khách`). |
| Responsive, no breakage | Vietnamese text is longer than English — buttons and cards are built to grow, not overflow. Tested at 360px wide (see `09-home-vi-mobile-360.png`). |
| RTL-ready | All CSS uses logical properties (`ms-`/`me-`/`ps-`/`pe-`, `start`/`end`) — `grep margin-left/right` returns 0 in code. `dir` is set from the locale. **RTL-ready, no AR locale added yet (no verified translation).** |
| Fast | Lighthouse, measured locally (see below). |

## Lighthouse scores (measured, not claimed)

Lighthouse 13, run against the production static build on a local server. Full JSON reports: [`docs/lighthouse/`](docs/lighthouse/) (screenshot: [`docs/screenshots/11-lighthouse-en-mobile.png`](docs/screenshots/11-lighthouse-en-mobile.png)).

| Page | Device | Performance | Accessibility | Best Practices | SEO |
| --- | --- | --- | --- | --- | --- |
| `/en/` | Desktop | 100 | 100 | 100 | 100 |
| `/vi/` | Desktop | 100 | 100 | 100 | 100 |
| `/en/` | Mobile | 72–83* | 100 | 100 | 100 |
| `/vi/` | Mobile | 80* | 100 | 100 | 100 |

\* Mobile Performance is still below my 90 target. Measured 2026-12-05, after one JS-reduction pass (see below): EN mobile gave 72 / 83 / 83 across 3 runs (median 83, LCP ≈ 2.4 s, TBT ≈ 570 ms), VI mobile 80 in 1 run (LCP ≈ 2.7 s). The baseline just before the pass was EN 86 / 94 / 86 (median 86), VI 87 — so the score did not improve within run-to-run variance, which is wide on this machine (one baseline run hit 94, one after-run dipped to 72 with TBT 1.5 s while other work was running on the same machine). The bottleneck is still the Next.js/React runtime JavaScript under Lighthouse's simulated Slow 4G + 4× CPU throttling, not the images (hero is 82 KB on phones, all images compressed). On real hosting and real phones it will be faster — but I am reporting the measured number, not the hoped-for one.

**JS-reduction pass (2026-12-05):** next-intl now runs server-side only. The header, language switcher and booking form no longer import it in the browser: all strings are resolved on the server and passed as props, internal links use plain `next/link`, and the switcher is plain links (`/en/about` → `/vi/about`). `i18n/navigation.ts` is deleted. Shipped JS on the homepage fell by 47 KB raw (~15 KB gzip) and the page HTML by ~9 KB (total page weight 524 → 506 KB). (The unused-JS audit reads 30 KB in both the before and after runs, so that figure did not move.) The mobile score still did not clear 90, so the shortfall stands as recorded above.

## How i18n works here

- **Stack:** Next.js 16 (App Router) + React 19 + TypeScript + **next-intl v4** + Tailwind CSS 4. (Not `next-i18next` — it is deprecated for App Router.)
- **Routing:** `i18n/routing.ts` — `locales: ["en", "vi"]`, `defaultLocale: "en"`, `localePrefix: "always"`. `proxy.ts` (Next 16's name for middleware) negotiates the locale and sets the `NEXT_LOCALE` cookie.
- **Messages:** `messages/en.json` + `messages/vi.json`, namespaces `Nav` / `Home` / `Menu` / `About` / `Gallery` / `Contact` / `Footer` / `Common`. Menu content lives in `data/menu.ts` (names in both languages, prices in VND); `lib/format.ts` formats them per locale.
- **Adding a language = 1 file + 1 line:** add `messages/xx.json` (same keys), add `"xx"` to `locales` in `i18n/routing.ts`. That is all — routing, switcher, hreflang, canonical and sitemap pick it up automatically. (You supply the translations, or I arrange a translator — I do not ship machine-translated copy as final.)
- **SEO:** `lib/seo.ts` builds canonical + hreflang + Open Graph per page and locale; `app/sitemap.ts` lists both locale URLs.

## Run it yourself — 3 commands

```bash
npm install
npm run build
npx serve out
```

Then open http://localhost:3000/multilingual-demo/en/ (dev server: `npm run dev`, then http://localhost:3000/multilingual-demo/en/).

Useful checks: `npm run check-keys` (EN/VI key sets must match) · `npx tsc --noEmit` (TypeScript strict) · `node scripts/screenshots.mjs` (Playwright screenshots into `docs/screenshots/`).

## Screenshots

All real screenshots of this site, in [`docs/screenshots/`](docs/screenshots/): homepage EN/VI desktop, language switcher open, menu VI (VND prices) and EN (USD prices), contact form VI with validation errors, About EN, Gallery VI, mobile 360px homepage VI and menu EN, Lighthouse mobile report.

## What I can do for your site

| Package | What you get | Price* | Time |
| --- | --- | --- | --- |
| **Basic — Add i18n** | Your existing site, translated into EN/VI (up to 5 pages), language switcher, locale URLs | $50 | 3 days |
| **Standard — Bilingual site** | A new bilingual website (5–6 pages) like this demo, with booking/contact form and SEO | $100 | 5 days |
| **Premium — Bilingual + SEO** | Everything in Standard, plus hreflang/sitemap, RTL-ready CSS, and a Lighthouse report | $180 | 7 days |

\* Prices for a small café / homestay / restaurant / tour site. I work in English and Vietnamese. I do **not** take jobs that need an interview or a video call.

**What I need from you:** your text in both languages (or one language + a translator), your photos and logo, your address / opening hours / prices, and access to your hosting or domain if you want me to deploy it. No payment or account details are needed to start.

## Notes & limits (honest)

- **Fictional demo:** Hue Riverside Cafe, its people, prices and address are invented for this demo. Photos are free-licence Unsplash photos; any signage visible inside a photo is part of the photograph, not UI text.
- **Hosting:** this demo is a static export on GitHub Pages (free). There is no server, so the locale proxy (`proxy.ts`) does not run here — the bare `/` page redirects client-side, and every `/en/` + `/vi/` URL works directly. On Vercel, remove `output: "export"` from `next.config.ts` and the proxy handles locale detection server-side.
- **Structure note:** the locale layout lives at `app/(locale)/[locale]/layout.tsx` (inside a route group) so it can be the true root layout and render exactly one `<html lang="…">` per page — a plain `app/[locale]/layout.tsx` nested under `app/layout.tsx` produced duplicate `<html>` tags.
- **No AR locale yet:** the CSS and `dir` handling are RTL-ready, but I have no verified Arabic translation, so no AR locale is shipped.

---

Built by **Quang Huy Phan** — Frontend Developer, Hue, Vietnam · $12/hr · [GitHub](https://github.com/phanthequanghuy04-png) · [Fiverr](https://www.fiverr.com/quanghuyphan04)

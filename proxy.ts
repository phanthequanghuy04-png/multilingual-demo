import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Next.js 16 calls this file `proxy.ts` (previously `middleware.ts`).
// It negotiates the locale, redirects bare `/` to the default locale and
// sets the NEXT_LOCALE cookie. It only runs on a server (e.g. Vercel) —
// with `output: 'export'` (GitHub Pages) the static site relies on the
// client-side redirect in app/page.tsx instead.
export default createMiddleware(routing);

export const config = {
  // Match all pathnames except for API routes, Next internals and files
  // with an extension (e.g. favicon.ico, images).
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};

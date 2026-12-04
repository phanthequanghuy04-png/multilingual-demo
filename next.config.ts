import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {
  // Static export so the demo can be hosted free on GitHub Pages.
  // On Vercel, remove `output: 'export'` to enable the proxy (locale
  // detection + redirects) in proxy.ts.
  output: "export",
  // GitHub Pages serves this repo as a *project* site, so every URL lives
  // under /multilingual-demo. basePath makes Next.js generate links and
  // asset URLs with that prefix (local dev: http://localhost:3000/multilingual-demo/en/).
  basePath: "/multilingual-demo",
  // Emit /en/index.html (not /en.html) so directory URLs like /en/ work
  // on static hosts such as GitHub Pages.
  trailingSlash: true,
  images: {
    // next/image optimisation needs a server; static export serves files as-is.
    unoptimized: true,
  },
};

export default withNextIntl(nextConfig);

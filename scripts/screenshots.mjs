// Captures the required README screenshots with Playwright (chromium).
// Usage: node scripts/screenshots.mjs  (serves nothing — run a static
// server on http://localhost:3000 first, e.g. `python3 -m http.server 3000 -d out`)
import { chromium } from "playwright-core";

const BASE = "http://localhost:3000";
const OUT = "docs/screenshots";
const exe = process.env.CHROME_PATH;

const browser = await chromium.launch({ executablePath: exe });

async function shot(page, url, file, opts = {}) {
  await page.goto(url, { waitUntil: "networkidle" });
  await page.waitForTimeout(600);
  if (opts.click) {
    await page.click(opts.click);
    await page.waitForTimeout(400);
  }
  if (opts.fill) {
    for (const [sel, val] of Object.entries(opts.fill)) {
      await page.fill(sel, val);
    }
  }
  if (opts.submit) {
    await page.click(opts.submit);
    await page.waitForTimeout(500);
  }
  await page.screenshot({ path: `${OUT}/${file}`, fullPage: opts.fullPage ?? false });
  console.log("saved", file);
}

const desktop = await browser.newPage({ viewport: { width: 1280, height: 800 } });
await shot(desktop, `${BASE}/en/`, "01-home-en-desktop.png");
await shot(desktop, `${BASE}/vi/`, "02-home-vi-desktop.png");
await shot(desktop, `${BASE}/en/`, "03-switcher-open.png", {
  click: 'button[aria-haspopup="listbox"]',
});
await shot(desktop, `${BASE}/vi/menu`, "04-menu-vi.png");
await shot(desktop, `${BASE}/en/menu`, "05-menu-en.png");
await shot(desktop, `${BASE}/vi/contact`, "06-contact-vi-validation.png", {
  submit: 'button[type="submit"]',
});
await shot(desktop, `${BASE}/en/about`, "07-about-en-desktop.png");
await shot(desktop, `${BASE}/vi/gallery`, "08-gallery-vi-desktop.png");
await desktop.close();

const mobile = await browser.newPage({ viewport: { width: 360, height: 800 } });
await shot(mobile, `${BASE}/vi/`, "09-home-vi-mobile-360.png", { fullPage: true });
await shot(mobile, `${BASE}/en/menu`, "10-menu-en-mobile-360.png", { fullPage: true });
await mobile.close();

await browser.close();
console.log("done");

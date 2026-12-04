// Runs Lighthouse against the built static site using a Playwright-launched
// Chromium (chrome-launcher cannot start Chrome in this container).
// Usage: node scripts/lighthouse.mjs
import { chromium } from "playwright-core";
import { spawnSync } from "node:child_process";
import { writeFileSync } from "node:fs";

const CHROME = process.env.CHROME_PATH;
const browser = await chromium.launch({
  executablePath: CHROME,
  args: ["--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage", "--remote-debugging-port=9222"],
});
const port = 9222;

const runs = [
  { url: "http://localhost:3000/en/", out: "docs/lighthouse/en-mobile.json", preset: null },
  { url: "http://localhost:3000/vi/", out: "docs/lighthouse/vi-mobile.json", preset: null },
  { url: "http://localhost:3000/en/", out: "docs/lighthouse/en-desktop.json", preset: "desktop" },
  { url: "http://localhost:3000/vi/", out: "docs/lighthouse/vi-desktop.json", preset: "desktop" },
];

for (const run of runs) {
  const args = [
    "lighthouse", run.url,
    "--port", String(port),
    "--output=json", `--output-path=${run.out}`,
    "--only-categories=performance,accessibility,best-practices,seo",
    "--quiet",
  ];
  if (run.preset) args.push("--preset=desktop");
  const res = spawnSync("npx", args, { stdio: "inherit", env: { ...process.env, CHROME_PATH: CHROME } });
  console.log(run.out, "exit", res.status);
}

await browser.close();

for (const run of runs) {
  try {
    const r = JSON.parse((await import("node:fs")).readFileSync(run.out, "utf8"));
    const c = r.categories;
    console.log(
      run.out,
      "perf=" + Math.round(c.performance.score * 100),
      "a11y=" + Math.round(c.accessibility.score * 100),
      "bp=" + Math.round(c["best-practices"].score * 100),
      "seo=" + Math.round(c.seo.score * 100),
    );
  } catch (e) {
    console.log(run.out, "NO RESULT", e.message);
  }
}

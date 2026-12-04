import { chromium } from "playwright-core";
import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
const PORT = 9224;
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH, args: ["--no-sandbox","--disable-gpu","--disable-dev-shm-usage",`--remote-debugging-port=${PORT}`] });
for (const [url, out] of [["http://localhost:3000/en/","docs/lighthouse/en-mobile.json"],["http://localhost:3000/vi/","docs/lighthouse/vi-mobile.json"]]) {
  const code = await new Promise((resolve) => {
    const p = spawn("npx", ["lighthouse", url, "--port", String(PORT), "--output=json", `--output-path=${out}`, "--only-categories=performance,accessibility,best-practices,seo", "--max-wait-for-load=30000"], { stdio: "ignore", env: {...process.env} });
    p.on("exit", resolve);
    setTimeout(() => { try { p.kill("SIGKILL"); } catch {} resolve(-1); }, 120000);
  });
  console.log(out, "exit", code);
}
await browser.close();
for (const out of ["docs/lighthouse/en-mobile.json","docs/lighthouse/vi-mobile.json"]) {
  const r = JSON.parse(readFileSync(out, "utf8"));
  const c = r.categories;
  console.log(out, "perf="+Math.round(c.performance.score*100), "a11y="+Math.round(c.accessibility.score*100), "bp="+Math.round(c["best-practices"].score*100), "seo="+Math.round(c.seo.score*100), "LCP="+r.audits["largest-contentful-paint"].displayValue, "TBT="+r.audits["total-blocking-time"].displayValue);
}

// Runs Lighthouse (mobile + desktop, EN + VI) against the local static build.
// Usage: CHROME_PATH=... node scripts/lighthouse.mjs
import { chromium } from "playwright-core";
import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";

const PORT = 9223;
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  args: ["--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage", `--remote-debugging-port=${PORT}`],
});

const runs = [
  { url: "http://localhost:3000/en/", out: "docs/lighthouse/en-mobile.json", preset: null },
  { url: "http://localhost:3000/vi/", out: "docs/lighthouse/vi-mobile.json", preset: null },
  { url: "http://localhost:3000/en/", out: "docs/lighthouse/en-desktop.json", preset: "desktop" },
  { url: "http://localhost:3000/vi/", out: "docs/lighthouse/vi-desktop.json", preset: "desktop" },
];

function runLh(run) {
  return new Promise((resolve) => {
    const args = [
      "lighthouse", run.url,
      "--port", String(PORT),
      "--output=json", `--output-path=${run.out}`,
      "--only-categories=performance,accessibility,best-practices,seo",
      "--max-wait-for-load=30000",
    ];
    if (run.preset) args.push("--preset=desktop");
    const p = spawn("npx", args, { stdio: "ignore", env: { ...process.env } });
    p.on("exit", (code) => resolve(code));
    setTimeout(() => { try { p.kill("SIGKILL"); } catch {} resolve(-1); }, 120000);
  });
}

for (const run of runs) {
  const code = await runLh(run);
  console.log(run.out, "exit", code);
}
await browser.close();

for (const run of runs) {
  try {
    const r = JSON.parse(readFileSync(run.out, "utf8"));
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

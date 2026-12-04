import { chromium } from "playwright-core";
import { spawn } from "node:child_process";
const PORT = 9225;
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH, args: ["--no-sandbox","--disable-gpu","--disable-dev-shm-usage",`--remote-debugging-port=${PORT}`] });
await new Promise((resolve) => {
  const p = spawn("npx", ["lighthouse","http://localhost:3001/multilingual-demo/en/","--port",String(PORT),"--output=html","--output-path=docs/lighthouse/en-mobile.html","--only-categories=performance,accessibility,best-practices,seo","--max-wait-for-load=30000"], { stdio: "ignore", env: {...process.env} });
  p.on("exit", resolve);
  setTimeout(() => { try { p.kill("SIGKILL"); } catch {} resolve(-1); }, 120000);
});
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await page.goto("file:///home/hatch/workspace/multilingual-demo/docs/lighthouse/en-mobile.html", { waitUntil: "load" });
await page.waitForTimeout(1500);
await page.screenshot({ path: "docs/screenshots/11-lighthouse-en-mobile.png" });
console.log("saved 11-lighthouse-en-mobile.png");
await browser.close();

/**
 * Record short product demo videos for portfolio case studies.
 * Run: node scripts/record-demos.mjs
 */
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, "../images/projects");
const tmpDir = path.join(outDir, "_video-tmp");
fs.mkdirSync(tmpDir, { recursive: true });

async function record({ fileName, steps }) {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 720 },
    locale: "vi-VN",
    recordVideo: { dir: tmpDir, size: { width: 1280, height: 720 } },
  });
  const page = await context.newPage();

  for (const step of steps) {
    if (step.goto) {
      try {
        await page.goto(step.goto, { waitUntil: "networkidle", timeout: 90000 });
      } catch {
        await page.goto(step.goto, { waitUntil: "domcontentloaded", timeout: 60000 });
      }
    }
    if (step.click) {
      const loc = page.locator(step.click).first();
      if ((await loc.count()) > 0) {
        await loc.click({ timeout: 8000 }).catch(() => {});
      }
    }
    if (step.wheel) await page.mouse.wheel(0, step.wheel);
    await page.waitForTimeout(step.wait ?? 1600);
  }

  await page.waitForTimeout(700);
  const video = page.video();
  const rawPath = video ? await video.path() : null;
  await context.close();
  await browser.close();

  if (!rawPath || !fs.existsSync(rawPath)) return null;
  const dest = path.join(outDir, fileName);
  fs.copyFileSync(rawPath, dest);
  return dest;
}

const platform = await record({
  fileName: "siupo-platform-demo.webm",
  steps: [
    { goto: "https://siupo.pro.vn/vi/customer", wait: 2400 },
    { wheel: 650, wait: 1500 },
    { goto: "https://siupo.pro.vn/vi/customer/search", wait: 2300 },
    { wheel: 450, wait: 1300 },
    { goto: "https://siupo.pro.vn/vi/customer/restaurants/40", wait: 2500 },
    { wheel: 750, wait: 1600 },
    { goto: "https://siupo.pro.vn/vi/merchant", wait: 2300 },
    { goto: "https://siupo.pro.vn/vi/admin", wait: 2100 },
  ],
});

const restaurant = await record({
  fileName: "siupo-restaurant-demo.webm",
  steps: [
    { goto: "https://www.siupo.id.vn/", wait: 2400 },
    { wheel: 750, wait: 1500 },
    { click: 'a:text-is("Menu")', wait: 2300 },
    { wheel: 500, wait: 1300 },
    { click: 'a:text-is("Shop")', wait: 2300 },
    { wheel: 400, wait: 1300 },
    { click: 'a:text-is("Vouchers")', wait: 2100 },
    { click: 'a:text-is("About Us")', wait: 1900 },
    { goto: "https://www.siupo.id.vn/", wait: 1700 },
  ],
});

console.log(JSON.stringify({ platform, restaurant }, null, 2));

/**
 * Process GoFullPage captures → clean viewport WebP crops for case studies.
 * Run: node scripts/process-captures.mjs
 */
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "images/projects");

const jobs = [
  // Platform — customer
  {
    src: "images/projects/siupo-platform/screencapture-siupo-pro-vn-vi-customer-2026-07-24-16_25_36.png",
    out: "plat-customer-home",
    slices: [
      { y: 0, h: 1080, suffix: "" },
      { y: 1100, h: 1080, suffix: "-featured" },
    ],
  },
  {
    src: "images/projects/siupo-platform/screencapture-siupo-pro-vn-vi-customer-search-2026-07-24-16_26_05.png",
    out: "plat-customer-search",
    slices: [{ y: 0, h: 1080, suffix: "" }],
  },
  {
    src: "images/projects/siupo-platform/screencapture-siupo-pro-vn-vi-customer-restaurants-6-2026-07-24-16_26_28.png",
    out: "plat-customer-detail",
    slices: [{ y: 0, h: 1080, suffix: "" }],
  },
  {
    src: "images/projects/siupo-platform/screencapture-siupo-pro-vn-vi-customer-restaurants-120-2026-07-24-16_27_34.png",
    out: "plat-customer-booking",
    slices: [{ y: 0, h: 1080, suffix: "" }],
  },
  {
    src: "images/projects/siupo-platform/screencapture-siupo-pro-vn-vi-customer-bookings-2026-07-24-16_29_33.png",
    out: "plat-customer-bookings",
    slices: [{ y: 0, h: 1080, suffix: "" }],
  },
  {
    src: "images/projects/siupo-platform/screencapture-siupo-pro-vn-vi-customer-rewards-2026-07-24-16_29_44.png",
    out: "plat-customer-rewards",
    slices: [{ y: 0, h: 1080, suffix: "" }],
  },
  // Platform — merchant / admin (post-login detail)
  {
    src: "images/projects/siupo-platform/screencapture-siupo-pro-vn-vi-merchant-floor-plan-2026-07-24-16_31_05.png",
    out: "plat-merchant-floorplan",
    slices: [{ y: 0, h: 829, suffix: "" }],
  },
  {
    src: "images/projects/siupo-platform/screencapture-siupo-pro-vn-vi-merchant-login-2026-07-24-16_33_59.png",
    out: "plat-merchant-login",
    slices: [{ y: 0, h: 945, suffix: "" }],
  },
  {
    src: "images/projects/siupo-platform/screencapture-siupo-pro-vn-vi-admin-dashboard-2026-07-24-16_32_34.png",
    out: "plat-admin-dashboard",
    slices: [
      { y: 0, h: 1080, suffix: "" },
      { y: 900, h: 1080, suffix: "-more" },
    ],
  },
  {
    src: "images/projects/siupo-platform/screencapture-siupo-pro-vn-vi-admin-login-2026-07-24-16_33_37.png",
    out: "plat-admin-login",
    slices: [{ y: 0, h: 945, suffix: "" }],
  },
  // Restaurant
  {
    src: "images/projects/siupo-restaurant/screencapture-siupo-id-vn-2026-07-24-16_34_23.png",
    out: "rest-home",
    slices: [
      { y: 0, h: 1080, suffix: "" },
      { y: 1200, h: 1080, suffix: "-sections" },
    ],
  },
  {
    src: "images/projects/siupo-restaurant/screencapture-siupo-id-vn-menu-2026-07-24-16_34_47.png",
    out: "rest-menu",
    slices: [{ y: 0, h: 1080, suffix: "" }],
  },
  {
    src: "images/projects/siupo-restaurant/screencapture-siupo-id-vn-shop-2026-07-24-16_35_02.png",
    out: "rest-shop",
    slices: [{ y: 0, h: 1080, suffix: "" }],
  },
  {
    src: "images/projects/siupo-restaurant/screencapture-siupo-id-vn-vouchers-2026-07-24-16_35_09.png",
    out: "rest-vouchers",
    slices: [{ y: 0, h: 1080, suffix: "" }],
  },
  {
    src: "images/projects/siupo-restaurant/screencapture-siupo-id-vn-about-2026-07-24-16_34_56.png",
    out: "rest-about",
    slices: [{ y: 0, h: 1080, suffix: "" }],
  },
];

const report = [];

for (const job of jobs) {
  const input = path.join(root, job.src);
  if (!fs.existsSync(input)) {
    report.push({ skip: job.src });
    continue;
  }
  const meta = await sharp(input).metadata();
  for (const slice of job.slices) {
    const height = Math.min(slice.h, Math.max(1, (meta.height || slice.h) - slice.y));
    const width = Math.min(1920, meta.width || 1920);
    const name = `${job.out}${slice.suffix}`;
    const webpPath = path.join(outDir, `${name}.webp`);
    const jpgPath = path.join(outDir, `${name}.jpg`);

    const pipeline = sharp(input)
      .extract({ left: 0, top: slice.y, width, height })
      .resize({ width: 1440, withoutEnlargement: true });

    await pipeline.clone().webp({ quality: 76 }).toFile(webpPath);
    await pipeline.clone().jpeg({ quality: 82, mozjpeg: true }).toFile(jpgPath);

    report.push({
      name,
      from: `${meta.width}x${meta.height}@y${slice.y}`,
      webpKB: Math.round(fs.statSync(webpPath).size / 1024),
      jpgKB: Math.round(fs.statSync(jpgPath).size / 1024),
    });
  }
}

// Covers for project cards
const coverMap = [
  ["plat-customer-home.webp", "project-siupo-platform.webp"],
  ["plat-customer-home.jpg", "project-siupo-platform.jpg"],
  ["rest-home.webp", "project-siupo-restaurant.webp"],
  ["rest-home.jpg", "project-siupo-restaurant.jpg"],
];
for (const [from, to] of coverMap) {
  const a = path.join(outDir, from);
  const b = path.join(outDir, to);
  if (fs.existsSync(a)) fs.copyFileSync(a, b);
}

console.log(JSON.stringify(report, null, 2));

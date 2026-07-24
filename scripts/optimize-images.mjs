/**
 * Generate WebP variants for portfolio images.
 * Run: node scripts/optimize-images.mjs
 */
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const report = [];

async function writeWebp(inputRel, width = 1440, quality = 74) {
  const inputPath = path.join(root, inputRel);
  if (!fs.existsSync(inputPath)) return;
  const before = fs.statSync(inputPath).size;
  const outRel = inputRel.replace(/\.(png|jpg|jpeg)$/i, ".webp");
  const outPath = path.join(root, outRel);
  await sharp(inputPath)
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .webp({ quality })
    .toFile(outPath);
  report.push({
    from: inputRel,
    to: outRel,
    beforeKB: Math.round(before / 1024),
    afterKB: Math.round(fs.statSync(outPath).size / 1024),
  });
}

await writeWebp("images/about-me/avata.jpg", 720, 72);

const galleryDir = path.join(root, "images/projects");
for (const name of fs.readdirSync(galleryDir)) {
  if (!/\.(png|jpg|jpeg)$/i.test(name)) continue;
  if (name.startsWith("_") || name === "project-siupo.png") continue;
  await writeWebp(path.join("images/projects", name), 1440, 74);
}

console.log(JSON.stringify(report, null, 2));

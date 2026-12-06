
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const inputDir = "public/uploads";
const outputDir = "public/uploads-webp";

await fs.mkdir(outputDir, { recursive: true });

// جلوگیری از بازنویسی خروجی‌های قبلی
const existing = await fs.readdir(outputDir);

if (existing.length > 0) {
  throw new Error(
    "پوشه خروجی خالی نیست. برای جلوگیری از بازنویسی، عملیات متوقف شد."
  );
}

// const files = (await fs.readdir(inputDir)).filter(async (file) => {
//   return true;
// });

const entries = await fs.readdir(inputDir, { withFileTypes: true });
const files = entries.filter(entry => entry.isFile()).map(entry => entry.name);



let totalBefore = 0;
let totalAfter = 0;
let success = 0;
let failed = 0;

console.log(`Starting conversion of ${files.length} images...\n`);

for (let i = 0; i < files.length; i++) {
  const file = files[i];
  const source = path.join(inputDir, file);
  const target = path.join(outputDir, `${file}.webp`);

  try {
    const stat = await fs.stat(source);

    if (!stat.isFile()) continue;

    await sharp(source)
      .rotate()
      .webp({ quality: 82, effort: 4 })
      .toFile(target);

    const outputStat = await fs.stat(target);

    totalBefore += stat.size;
    totalAfter += outputStat.size;
    success++;

    if ((i + 1) % 50 === 0 || i === files.length - 1) {
      console.log(`Progress: ${i + 1}/${files.length}`);
    }
  } catch (error) {
    failed++;
    console.error(`Failed: ${file}`, error.message);
  }
}

console.log("\n========== Conversion Report ==========");
console.log(`Successful: ${success}`);
console.log(`Failed: ${failed}`);
console.log(`Original size: ${(totalBefore / 1024 / 1024).toFixed(2)} MB`);
console.log(`WebP size: ${(totalAfter / 1024 / 1024).toFixed(2)} MB`);

if (totalBefore > 0) {
  console.log(
    `Reduction: ${((1 - totalAfter / totalBefore) * 100).toFixed(2)}%`
  );
}

console.log("========================================");

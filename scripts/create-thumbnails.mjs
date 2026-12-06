import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const inputDir = "public/uploads-webp";
const outputDir = "public/uploads-thumb";

await fs.mkdir(outputDir, { recursive: true });

const files = (await fs.readdir(inputDir)).filter(file =>
  file.toLowerCase().endsWith(".webp")
);

let success = 0;
let skipped = 0;
let failed = 0;

console.log(`Starting thumbnails generation: ${files.length} images\n`);

for (let i = 0; i < files.length; i++) {
  const file = files[i];

  const source = path.join(inputDir, file);
  const target = path.join(outputDir, file);

  try {
    try {
      await fs.access(target);
      skipped++;
      continue;
    } catch {}

    await sharp(source)
      .resize({
        width: 400,
        withoutEnlargement: true,
      })
      .webp({ quality: 75, effort: 4 })
      .toFile(target);

    success++;

    if ((i + 1) % 50 === 0 || i === files.length - 1) {
      console.log(`Progress: ${i + 1}/${files.length}`);
    }
  } catch (error) {
    failed++;
    console.error(`Failed: ${file}`, error.message);
  }
}

console.log("\n========== Thumbnail Report ==========");
console.log(`Successful: ${success}`);
console.log(`Skipped: ${skipped}`);
console.log(`Failed: ${failed}`);
console.log("======================================");
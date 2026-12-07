
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const SOURCE_DIR = path.join(process.cwd(), "out", "uploads-webp");
const OUTPUT_DIR = path.join(process.cwd(), "out", "uploads-webp-2400");

const MAX_SIZE = 2400;
const QUALITY = 80;

async function resizeImages() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  const files = fs
    .readdirSync(SOURCE_DIR)
    .filter((file) => file.toLowerCase().endsWith(".webp"));

  let resized = 0;
  let copied = 0;
  let failed = 0;

  for (const file of files) {
    const sourcePath = path.join(SOURCE_DIR, file);
    const outputPath = path.join(OUTPUT_DIR, file);

    try {
      const metadata = await sharp(sourcePath).metadata();

      if (
        metadata.width <= MAX_SIZE &&
        metadata.height <= MAX_SIZE
      ) {
        fs.copyFileSync(sourcePath, outputPath);
        copied++;
        continue;
      }

      await sharp(sourcePath)
        .resize({
          width: MAX_SIZE,
          height: MAX_SIZE,
          fit: "inside",
          withoutEnlargement: true,
        })
        .webp({
          quality: QUALITY,
          effort: 6,
        })
        .toFile(outputPath);

      resized++;
    } catch (error) {
      failed++;
      console.error(`Failed: ${file}`, error.message);
    }
  }

  console.log("\nResize completed");
  console.log(`Resized: ${resized}`);
  console.log(`Copied: ${copied}`);
  console.log(`Failed: ${failed}`);
}

resizeImages();

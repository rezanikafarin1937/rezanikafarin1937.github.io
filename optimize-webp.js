
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const TARGET_DIR = path.join(process.cwd(), "out", "uploads-webp");
const BACKUP_DIR = path.join(process.cwd(), "out", "uploads-webp-backup");
const OUTPUT_DIR = path.join(process.cwd(), "out", "uploads-webp-optimized");

const QUALITY = 78;

async function optimizeImages() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  const files = fs
    .readdirSync(TARGET_DIR)
    .filter((file) => file.toLowerCase().endsWith(".webp"));

  let optimized = 0;
  let copied = 0;
  let failed = 0;
  let saved = 0;

  for (const file of files) {
    const sourcePath = path.join(TARGET_DIR, file);
    const backupPath = path.join(BACKUP_DIR, file);
    const outputPath = path.join(OUTPUT_DIR, file);
    const currentSize = fs.statSync(sourcePath).size;

    try {
      if (!fs.existsSync(backupPath)) {
        failed++;
        console.error(`Backup missing: ${file}`);
        continue;
      }

      const originalSize = fs.statSync(backupPath).size;

      if (currentSize < originalSize) {
        fs.copyFileSync(sourcePath, outputPath);
        copied++;
        continue;
      }

      await sharp(sourcePath)
        .webp({ quality: QUALITY, effort: 6 })
        .toFile(outputPath);

      const newSize = fs.statSync(outputPath).size;

      if (newSize < currentSize) {
        optimized++;
        saved += currentSize - newSize;
      } else {
        fs.copyFileSync(sourcePath, outputPath);
        copied++;
      }
    } catch (error) {
      failed++;
      console.error(`Failed: ${file}`, error.message);
    }
  }

  console.log("\nOptimization completed");
  console.log(`Optimized: ${optimized}`);
  console.log(`Copied: ${copied}`);
  console.log(`Failed: ${failed}`);
  console.log(`Saved: ${(saved / 1024 / 1024).toFixed(2)} MB`);
}

optimizeImages();

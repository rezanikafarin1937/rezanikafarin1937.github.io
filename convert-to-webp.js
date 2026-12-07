
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const PUBLIC_DIR = path.join(process.cwd(), "public");

// پوشه‌هایی که نباید بررسی شوند
const EXCLUDED_DIRS = ["uploads-webp"];

const QUALITY = 80;

const IMAGE_EXTENSIONS = [
  ".jpg",
  ".jpeg",
  ".png",
  ".gif",
  ".bmp",
  ".tiff",
  ".tif",
  ".avif",
  ".heic",
  ".heif"
];

let converted = 0;
let skipped = 0;
let failed = 0;

let originalSize = 0;
let convertedSize = 0;

async function scanDirectory(directory) {
  const files = await fs.promises.readdir(directory, {
    withFileTypes: true,
  });

  for (const file of files) {
    const filePath = path.join(directory, file.name);

    if (file.isDirectory()) {
      if (EXCLUDED_DIRS.includes(file.name)) {
        continue;
      }

      await scanDirectory(filePath);
      continue;
    }

    const extension = path.extname(file.name).toLowerCase();

    // تصاویر WebP یا فایل‌های غیرتصویری نادیده گرفته می‌شوند
    if (!IMAGE_EXTENSIONS.includes(extension)) {
      continue;
    }

    try {
      const outputPath = filePath.replace(
        /\.[^.]+$/,
        ".webp"
      );

      // اگر فایل WebP هم‌نام از قبل وجود دارد، فایل اصلی حذف نمی‌شود
      if (fs.existsSync(outputPath)) {
        console.log(`رد شد: ${filePath}`);
        skipped++;
        continue;
      }

      const inputSize = (
        await fs.promises.stat(filePath)
      ).size;

      await sharp(filePath)
        .webp({
          quality: QUALITY,
          effort: 5,
        })
        .toFile(outputPath);

      const outputSize = (
        await fs.promises.stat(outputPath)
      ).size;

      originalSize += inputSize;
      convertedSize += outputSize;

      // حذف تصویر اصلی فقط پس از تبدیل موفق
      await fs.promises.unlink(filePath);

      converted++;

      console.log(`تبدیل شد: ${filePath}`);
    } catch (error) {
      failed++;

      console.error(
        `خطا در ${filePath}: ${error.message}`
      );
    }
  }
}

async function main() {
  console.log("شروع بررسی تصاویر پوشه public...");
  console.log("--------------------------------");

  await scanDirectory(PUBLIC_DIR);

  console.log("\nعملیات تمام شد.");
  console.log("--------------------------------");
  console.log(`تبدیل موفق: ${converted}`);
  console.log(`رد شده: ${skipped}`);
  console.log(`خطا: ${failed}`);

  console.log(
    `حجم تصاویر اصلی: ${(originalSize / 1024 / 1024).toFixed(2)} MB`
  );

  console.log(
    `حجم تصاویر WebP: ${(convertedSize / 1024 / 1024).toFixed(2)} MB`
  );

  console.log("--------------------------------");
}

main().catch(console.error);

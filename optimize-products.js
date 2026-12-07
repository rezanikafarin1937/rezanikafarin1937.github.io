
const fs = require("fs");
const path = require("path");

// مسیر فایل محصولات و پوشه تصاویر
const productsPath = path.join(
  process.cwd(),
  "public/database/products.json"
);

const imagesDir = path.join(
  process.cwd(),
  "public/uploads-webp"
);

const KEEP_IMAGES = 3;

// بررسی وجود مسیرها
if (!fs.existsSync(productsPath)) {
  throw new Error("فایل products.json پیدا نشد!");
}

if (!fs.existsSync(imagesDir)) {
  throw new Error("پوشه uploads-webp پیدا نشد!");
}

// خواندن اطلاعات محصولات
const productsData = JSON.parse(
  fs.readFileSync(productsPath, "utf8")
);

if (!Array.isArray(productsData.products)) {
  throw new Error("آرایه products در فایل JSON پیدا نشد!");
}

// پشتیبان‌گیری از فایل JSON
const backupPath = productsPath.replace(
  ".json",
  `.backup-${Date.now()}.json`
);

fs.copyFileSync(productsPath, backupPath);

let removedImages = [];
let keptCount = 0;
let removedCount = 0;

// بررسی تصاویر هر محصول
productsData.products.forEach((product) => {
  if (!Array.isArray(product.images)) return;

  // حذف موارد تکراری در آرایه تصاویر
  const uniqueImages = [...new Set(product.images)];

  // محاسبه حجم فایل تصاویر
  const imageDetails = uniqueImages
    .map((image, index) => {
      const fileName = `${image}.webp`;
      const filePath = path.join(imagesDir, fileName);

      if (!fs.existsSync(filePath)) {
        console.warn(`تصویر پیدا نشد: ${fileName}`);
        return null;
      }

      return {
        name: image,
        path: filePath,
        size: fs.statSync(filePath).size,
        index,
      };
    })
    .filter(Boolean);

  // انتخاب سه تصویر با حجم بیشتر
  const selectedImages = imageDetails
    .sort((a, b) => b.size - a.size)
    .slice(0, KEEP_IMAGES)
    .sort((a, b) => a.index - b.index);

  const selectedNames = selectedImages.map(
    (image) => image.name
  );

  // ثبت تصاویر اضافی
  const removed = uniqueImages.filter(
    (image) => !selectedNames.includes(image)
  );

  removedImages.push(...removed);

  // به‌روزرسانی آرایه تصاویر محصول
  product.images = selectedNames;

  keptCount += selectedNames.length;
  removedCount += removed.length;
});

// شناسایی تمام تصاویر مورد استفاده در محصولات
const usedImages = new Set();

productsData.products.forEach((product) => {
  if (!Array.isArray(product.images)) return;

  product.images.forEach((image) => {
    usedImages.add(image);
  });
});

// حذف فایل‌های اضافی، فقط اگر محصول دیگری از آن‌ها استفاده نکند
const uniqueRemovedImages = [...new Set(removedImages)];

let deletedFiles = 0;
let savedBytes = 0;

uniqueRemovedImages.forEach((image) => {
  if (usedImages.has(image)) return;

  const filePath = path.join(
    imagesDir,
    `${image}.webp`
  );

  if (fs.existsSync(filePath)) {
    const fileSize = fs.statSync(filePath).size;

    fs.unlinkSync(filePath);

    deletedFiles++;
    savedBytes += fileSize;
  }
});

// ذخیره JSON اصلاح‌شده
fs.writeFileSync(
  productsPath,
  JSON.stringify(productsData, null, 2),
  "utf8"
);

console.log("\nعملیات بهینه‌سازی انجام شد.");
console.log("--------------------------------");
console.log(`تعداد محصولات: ${productsData.products.length}`);
console.log(`تصاویر نگه‌داشته‌شده: ${keptCount}`);
console.log(`تصاویر اضافی در JSON: ${removedCount}`);
console.log(`فایل‌های حذف‌شده: ${deletedFiles}`);
console.log(
  `حجم آزادشده: ${(savedBytes / 1024 / 1024).toFixed(2)} MB`
);
console.log("--------------------------------");
console.log(`نسخه پشتیبان: ${backupPath}`);

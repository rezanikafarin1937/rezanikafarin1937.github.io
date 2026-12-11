
const fs = require("fs");
const path = require("path");
const readline = require("readline");

// مسیر ریشه پروژه، مستقل از مسیر اجرای ترمینال
const projectRoot = path.resolve(__dirname, "..");

const productsPath = path.join(
  projectRoot,
  "public",
  "database",
  "products.json"
);

const uploadsPath = path.join(
  projectRoot,
  "public",
  "uploads-webp"
);

// استخراج نام تصویر بدون پسوند
function normalizeImageName(value) {
  if (typeof value !== "string" || !value.trim()) {
    throw new Error("نام تصویر نامعتبر است.");
  }

  let name = value.trim();

  try {
    name = decodeURIComponent(name);
  } catch {}

  name = name.split(/[?#]/)[0];
  name = path.posix.basename(name.replace(/\\/g, "/"));

  // حذف پسوند تصویر در صورت وجود
  name = name.replace(/\.(webp|jpg|jpeg|png)$/i, "");

  return name.toLowerCase();
}

// دریافت تأیید کاربر
function askConfirmation(question) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  return new Promise(resolve => {
    rl.question(question, answer => {
      rl.close();
      resolve(answer.trim().toLowerCase());
    });
  });
}

async function main() {
  // بررسی وجود مسیرها
  if (!fs.existsSync(productsPath)) {
    throw new Error("فایل products.json پیدا نشد.");
  }

  if (!fs.existsSync(uploadsPath)) {
    throw new Error("پوشه uploads-webp پیدا نشد.");
  }

  // خواندن JSON
  const data = JSON.parse(
    fs.readFileSync(productsPath, "utf8")
  );

  // ساختار واقعی فایل شما
  if (!data || !Array.isArray(data.products)) {
    throw new Error(
      "ساختار products.json معتبر نیست. عملیات متوقف شد."
    );
  }

  const products = data.products;

  if (products.length === 0) {
    throw new Error("هیچ محصولی پیدا نشد. حذف متوقف شد.");
  }

  // جمع‌آوری تصاویر استفاده‌شده
  const usedImages = new Set();

  for (const product of products) {
    if (!Array.isArray(product.images)) {
      throw new Error(
        `فیلد images محصول ${product.id} معتبر نیست. حذف متوقف شد.`
      );
    }

    for (const image of product.images) {
      usedImages.add(normalizeImageName(image));
    }
  }

  if (usedImages.size === 0) {
    throw new Error(
      "هیچ تصویر معتبری پیدا نشد. حذف متوقف شد."
    );
  }

  // خواندن فایل‌های WebP
  const files = fs.readdirSync(uploadsPath, {
    withFileTypes: true
  }).filter(file => {
    return file.isFile() &&
      path.extname(file.name).toLowerCase() === ".webp";
  });

  // مقایسه دقیق نام فایل با نام تصاویر JSON
  const unusedFiles = files.filter(file => {
    const fileName = normalizeImageName(file.name);

    return !usedImages.has(fileName);
  });

  // پیدا کردن تصاویر مرجع که فایلشان وجود ندارد
  const missingImages = [...usedImages].filter(imageName => {
    return !files.some(file =>
      normalizeImageName(file.name) === imageName
    );
  });

  // گزارش
  console.log("\n========== گزارش بررسی تصاویر ==========");
  console.log("تعداد محصولات:", products.length);
  console.log("تعداد نام تصاویر استفاده‌شده:", usedImages.size);
  console.log("تعداد فایل‌های WebP:", files.length);
  console.log("تعداد تصاویر بلااستفاده:", unusedFiles.length);
  console.log("تعداد تصاویر مرجعِ بدون فایل:", missingImages.length);

  if (missingImages.length > 0) {
    console.log("\nتصاویر ثبت‌شده در JSON که فایلشان پیدا نشد:");

    missingImages.forEach(name => {
      console.log(" - " + name);
    });
  }

  if (unusedFiles.length === 0) {
    console.log("\nهیچ تصویر بلااستفاده‌ای پیدا نشد.");
    return;
  }

  // نمایش کامل فایل‌های بلااستفاده
  console.log("\n========== تصاویر بلااستفاده ==========\n");

  let totalSize = 0;

  unusedFiles.forEach((file, index) => {
    const filePath = path.join(uploadsPath, file.name);
    const size = fs.statSync(filePath).size;

    totalSize += size;

    console.log(
      `${index + 1}. ${file.name} | ${(size / 1024 / 1024).toFixed(2)} MB`
    );
  });

  console.log("\nتعداد فایل‌های قابل حذف:", unusedFiles.length);
  console.log(
    "حجم قابل آزادسازی:",
    (totalSize / 1024 / 1024).toFixed(2),
    "MB"
  );

  // تأیید نهایی
  console.log("\nهیچ فایلی تا این مرحله حذف نشده است.");

  const answer = await askConfirmation(
    "\nآیا فایل‌های بالا حذف شوند؟ (y/n): "
  );

  if (answer !== "y" && answer !== "yes") {
    console.log("\nعملیات لغو شد. هیچ فایلی حذف نشد.");
    return;
  }

  // حذف فقط فایل‌های بلااستفاده
  let deletedCount = 0;

  for (const file of unusedFiles) {
    const filePath = path.join(uploadsPath, file.name);

    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      deletedCount++;
    }
  }

  console.log("\n========== نتیجه عملیات ==========");
  console.log("تعداد فایل‌های حذف‌شده:", deletedCount);
  console.log(
    "حجم آزادشده:",
    (totalSize / 1024 / 1024).toFixed(2),
    "MB"
  );

  console.log("\nعملیات با موفقیت انجام شد.");
}

main().catch(error => {
  console.error("\nخطا:", error.message);
  process.exitCode = 1;
});

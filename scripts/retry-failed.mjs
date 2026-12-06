
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const inputDir = "public/uploads";
const outputDir = "public/uploads-webp";

const files = [
  "1763783860436-۲۰۲۳۰۳۲۷_۱۶۲۴۰۳.jpg",
  "1766162574270-1763783860436-۲۰۲۳۰۳۲۷_۱۶۲۴۰۳.jpg",
  "1766163415774-1763783860436-۲۰۲۳۰۳۲۷_۱۶۲۴۰۳.jpg",
  "1766169422487-1763783860436-۲۰۲۳۰۳۲۷_۱۶۲۴۰۳.jpg",
];

for (const file of files) {
  const source = path.join(inputDir, file);
  const target = path.join(outputDir, `${file}.webp`);

  try {
    await sharp(source, { failOn: "none" })
      .rotate()
      .webp({ quality: 82, effort: 4 })
      .toFile(target);

    console.log(`Success: ${file}`);
  } catch (error) {
    console.log(`Still failed: ${file}`);
    console.log(error.message);
  }
}

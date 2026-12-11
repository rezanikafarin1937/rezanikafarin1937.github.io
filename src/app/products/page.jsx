import { readFile } from "fs/promises";
import path from "path";

import InfiniteLoading from "@/utils/infiniteLoading/InfiniteLoading";
import ItemCard from "@/components/item-card/ItemCard";

import styles from "./products.module.scss";

console.log("InfiniteLoading:", InfiniteLoading);
console.log("ItemCard:", ItemCard);

export const metadata = {
  title: "همه محصولات پوشانا",
  description:
    "مشاهده و خرید آنلاین انواع پوشاک زنانه، مردانه و بچگانه از فروشگاه پوشانا با تنوع محصولات و قیمت مناسب.",
  alternates: {
    canonical: "products",
  },
  openGraph: {
    title: "همه محصولات فروشگاه پوشانا",
    description:
      "جدیدترین محصولات پوشاک را در فروشگاه اینترنتی پوشانا مشاهده کنید.",
    type: "website",
  },
};

async function getProducts() {
  const filePath = path.join(
    process.cwd(),
    "public",
    "database",
    "products.json",
  );

  const file = await readFile(filePath, "utf8");
  const data = JSON.parse(file);

  return Array.isArray(data) ? data : data.products || [];
}

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <h1>همه محصولات پوشانا</h1>

        <p>
          جدیدترین محصولات پوشاک را مشاهده کنید و محصول موردنظر خود را انتخاب
          کنید.
        </p>
      </header>

      <InfiniteLoading products={products} limit={10}>
        <ItemCard />
      </InfiniteLoading>
    </main>
  );
}

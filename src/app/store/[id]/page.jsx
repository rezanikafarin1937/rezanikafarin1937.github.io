import { readFile } from "fs/promises";
import path from "path";
import { notFound } from "next/navigation";

import ZoomImage from "@/utils/zoom-image/ZoomImage";
import CartButton from "@/components/CartButton";
import Heading from "@/components/heading/Heading";
import SwiperSlider from "@/components/slider/swiper-slider/SwiperSlider";
import Link from "next/link";

import styles from "./product.module.scss";

// خواندن محصولات از فایل JSON
async function getProducts() {
  const filePath = path.join(
    process.cwd(),
    "public",
    "database",
    "products.json",
  );

  const file = await readFile(filePath, "utf8");
  const result = JSON.parse(file);

  return result.products || result;
}

// پیدا کردن محصول بر اساس شناسه
async function getProduct(id) {
  const products = await getProducts();

  return products.find((item) => String(item.id) === String(id));
}

// تولید صفحات استاتیک برای تمام محصولات
export async function generateStaticParams() {
  const products = await getProducts();

  return products.map((product) => ({
    id: String(product.id),
  }));
}

// فقط شناسه‌های موجود در JSON معتبر هستند
export const dynamicParams = false;

// تولید Metadata اختصاصی برای هر محصول
export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    return {
      title: "محصول یافت نشد",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const title = `${product.title} | خرید آنلاین پوشانا`;

  const description =
    product.description ||
    `مشاهده مشخصات، قیمت و خرید آنلاین ${product.title} از فروشگاه پوشانا.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/store/${id}`,
    },
    openGraph: {
      type: "website",
      locale: "fa_IR",
      title,
      description,
      siteName: "پوشانا",
    },
  };
}

// صفحه جزئیات محصول
async function ProductPage({ params }) {
  const { id } = await params;

  const allProducts = await getProducts();

  // پیدا کردن محصول موردنظر
  const product = allProducts.find((item) => String(item.id) === String(id));

  if (!product) {
    notFound();
  }

  // رنگ‌ها و سایزها
  const colors = product.colors ? product.colors.split("-") : [];

  const sizes = product.size ? product.size.split("-") : [];

  // محصولات مشابه
  const similarProducts = allProducts
    .filter(
      (item) =>
        String(item.id) !== String(product.id) &&
        item.cat === product.cat &&
        item.usage === product.usage,
    )
    .slice(0, 10);

  return (
    <>
      <div className={styles.parent__wrappertitle}>
        <nav aria-label="مسیر صفحه محصول">
          <ol className={styles.parent__titlepage}>
            <li>
              <Link href="/">فروشگاه پوشانا</Link>
            </li>

            <li>
              <span className={styles.parent__arrow}></span>
              <span>{product.cat}</span>
            </li>

            <li>
              <span className={styles.parent__arrow}></span>
              <span>{product.usage}</span>
            </li>

            <li>
              <span className={styles.parent__arrow}></span>
              <span>{product.title}</span>
            </li>

            <li>کد {Number(product.id).toLocaleString("fa")}</li>
          </ol>
        </nav>
      </div>

      <div className={styles.parent}>
        <div className={styles.parent__zoom}>
          <ZoomImage images={product.images} productTitle={product.title} />
          <br />

          <div className={styles.parent__wrapperbox}>
            <div
              className={styles.parent__titlebox}
              style={{ textAlign: "right" }}
            >
              سایر توضیحات
            </div>

            <div className={styles.parent__boxinfo}>
              <div className={styles.parent__info}>
                جنس :
                <span style={{ color: "var(--color-site)" }}>
                  {product.material}
                </span>
              </div>

              <div className={styles.parent__info}>
                سایز :
                <span style={{ color: "var(--color-site)" }}>
                  {product.size}
                </span>
              </div>

              <div className={styles.parent__info}>
                مدل :
                <span style={{ color: "var(--color-site)" }}>
                  {product.model}
                </span>
              </div>

              <div className={styles.parent__info}>
                رنگ‌ها :
                <span style={{ color: "var(--color-site)" }}>
                  {product.colors}
                </span>
              </div>

              <p className={styles.parent__chatter}>{product.description}</p>
            </div>
          </div>
        </div>

        <div className={styles.parent__description}>
          <h1 className={styles.parent__title}>
            {product.title} کد : {Number(product.id).toLocaleString("fa")}
          </h1>

          <p>
            شناسه محصول:{" "}
            <span style={{ color: "var(--color-site-two)" }}>
              {Number(product.id).toLocaleString("fa")}
            </span>
          </p>

          <div
            className="font-16 text-justify whitespace-nowrap"
            style={{ lineHeight: "26px" }}
          >
            توجه!
            <p>❌ حتماً راهنمای سایز مطالعه شود. ❌</p>
          </div>

          <div className={styles.parent__wrapperprice}>
            <div>
              {product.discount ? (
                <>
                  <del>{Number(product.price).toLocaleString("fa")} تومان</del>

                  <p style={{ color: "var(--active-text)" }}>
                    %{Number(product.discount).toLocaleString("fa")} تخفیف
                  </p>
                </>
              ) : null}
            </div>

            <div className={styles.parent__pricebox}>
              {product.discount
                ? (
                    Number(product.price) -
                    Number(product.price) * Number(product.discount / 100)
                  ).toLocaleString("fa")
                : Number(product.price).toLocaleString("fa")}{" "}
              تومان
            </div>
          </div>

          <div style={{ display: "flex" }}>
            <div
              className={styles.parent__title}
              style={{
                position: "relative",
                top: "1rem",
                marginLeft: "1rem",
              }}
            >
              تعداد:
            </div>

            <CartButton id={id} />
          </div>

          <div
            className="font-16 text-justify text-[var(--title-product)]"
            style={{ lineHeight: "26px" }}
          >
            ✔️ مرجوعی بی دردسر، راحت و سریع!
          </div>

          <div className={styles.parent__btnwrapper}>
            <Link className={styles.parent__btn} href="/login">
              افزودن به سبد خرید
            </Link>

            <Link className={styles.parent__btnfast} href="/login">
              خرید سریع
            </Link>
          </div>

          <div className={styles.parent__helpbox}>
            <div
              className="font-16 text-justify whitespace-nowrap"
              style={{ lineHeight: "26px" }}
            >
              توجه!
              <p>❌ حتماً راهنمای سایز مطالعه شود. ❌</p>
            </div>

            <br />

            <div className={styles.parent__othertitle}>جنس</div>

            <div className={styles.parent__wrappersize}>
              <p className={styles.parent__size}>{product.material}</p>
            </div>

            <br />

            <div className={styles.parent__othertitle}>سایزبندی</div>

            <div className={styles.parent__wrappersize}>
              {sizes.map((size, index) => (
                <p className={styles.parent__size} key={index}>
                  {size}
                </p>
              ))}
            </div>

            <br />

            <div className={styles.parent__othertitle}>رنگ‌بندی</div>

            <div className={styles.parent__wrappersize}>
              {colors.map((color, index) => (
                <p className={styles.parent__size} key={index}>
                  {color}
                </p>
              ))}
            </div>
          </div>

          <br />
        </div>
      </div>

      <div className="space"></div>

      <Heading title="محصولات مشابه" linkTitle="مشاهده همه" link="/store" />

      <br />

      <SwiperSlider data={similarProducts} />

      <br />
    </>
  );
}

export default ProductPage;

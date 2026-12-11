
import type { Metadata } from "next";

import HorizontalScroll from "@/components/horizontal-scroll/HorizontalScroll";
import { fetchUsage } from "@/components/fetch-usage/fetchUsage";
import { IUsagesProps } from "@/components/fetch-usage/fetchUsage";
import Avatar from "@/components/avatar/Avatar";
import Support from "@/components/support/Support";
import ServerSlider from "@/components/slider/ServerSlider";
import Slider from "@/utils/active-slider/Slider";
import WrpperSlider from "@/components/wrapper-slider/WrapperSlider";
import Accessories from "@/components/accessories/Accessories";
import Heading from "@/components/heading/Heading";
import FrameImage from "@/components/frame-image/FrameImage";
import Guarantee from "@/components/guarantee/Guarantee";
import WhyPoshana from "@/components/why-poshana/WhyPoshana";

export const metadata: Metadata = {
  title: "پوشانا | خرید آنلاین پوشاک زنانه، مردانه و بچگانه",
  description:
    "در فروشگاه اینترنتی پوشانا، جدیدترین پوشاک زنانه، مردانه و بچگانه را با تنوع بالا و قیمت مناسب مشاهده کنید. خرید آسان و مطمئن از پوشانا.",
  keywords: [
    "پوشانا",
    "خرید آنلاین پوشاک",
    "فروشگاه لباس",
    "خرید لباس زنانه",
    "خرید لباس مردانه",
    "خرید لباس بچگانه",
    "پوشاک نوجوانان",
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "پوشانا | فروشگاه اینترنتی پوشاک",
    description:
      "جدیدترین پوشاک زنانه، مردانه و بچگانه را در فروشگاه اینترنتی پوشانا مشاهده کنید.",
    type: "website",
    locale: "fa_IR",
    siteName: "پوشانا",
  },
  twitter: {
    card: "summary_large_image",
    title: "پوشانا | فروشگاه اینترنتی پوشاک",
    description:
      "خرید آنلاین پوشاک زنانه، مردانه و بچگانه از فروشگاه پوشانا.",
  },
};

export interface IProductItemProps {
  id: string;
  title: string;
  price: number;
  image: string;
  description: string;
}

const categories = [
  "/generalcategory/cat1.webp",
  "/generalcategory/cat2.webp",
  "/generalcategory/cat3.webp",
];

const linkOfCategories = ["/feminine", "/menswear", "/kidswear"];

const catBaby = [
  "/generalcategory/cat4.webp",
  "/generalcategory/cat5.webp",
];

async function Store() {
  const usages = await fetchUsage();

  return (
    <div className="flex flex-col">
      <HorizontalScroll>
        {usages.length > 0
          ? usages.map((usage: IUsagesProps) =>
              usage.image ? <Avatar key={usage.id} {...usage} /> : "",
            )
          : ""}
      </HorizontalScroll>

      <Slider images={["1.webp", "2.webp", "3.webp", "4.webp"]} />

      <WhyPoshana />

      <WrpperSlider
        bgColor="var(--active-text)"
        textColor="#fff"
        title="تخفیف‌های هیجان‌انگیز امروز"
        btnTitle="مشاهده همه"
      >
        <ServerSlider search="discount" />
      </WrpperSlider>

      <Accessories />

      <h1 className="relative top-9 text-[var(--active-text)] text-right text-[2rem] pr-4 max-[426px]:text-[1.5rem]">
        فروشگاه پوشانا
      </h1>

      <br />

      <Support
        images={categories}
        links={linkOfCategories}
        rounded="bottom"
      />

      <div className="space"></div>

      <Heading
        title="محصولات شگفت انگیز"
        linkTitle="مشاهده همه"
        link="/products"
      />

      <div style={{ marginTop: "1rem" }}></div>

      <ServerSlider search="old" />

      <div style={{ marginTop: "1rem" }}></div>

      <FrameImage />

      <div style={{ marginTop: "1rem" }}></div>

      <WrpperSlider
        title="جدیدترین محصولات این ماه"
        btnTitle="مشاهده همه"
        bgColor="#eee"
        textColor="var(--global-text)"
      >
        <ServerSlider search="new" borderColor="var(--active-text)" />
      </WrpperSlider>

      <div className="space"></div>

      <h2 className="text-[var(--active-text)] text-right text-[2rem] pr-4 max-[426px]:text-[1.5rem]">
        فروشگاه نوجوانان
      </h2>

      <br />

      <Support
        images={catBaby}
        links={["/boys", "/girls"]}
        rounded="all"
      />

      <div className="space-mobile-mode"></div>

      <Guarantee />
    </div>
  );
}

export default Store;

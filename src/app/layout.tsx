
import type { Metadata } from "next";
import Layout from "@/components/Layout";
import { ShoppingCartContextProvider } from "@/context/ShoppingCartContext";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://rezanikafarin1937.github.io/poshana/"),

  title: {
    default: "فروشگاه اینترنتی پوشانا | خرید آنلاین پوشاک",
    template: "%s | پوشانا",
  },

  description:
    "فروشگاه اینترنتی پوشانا؛ خرید آنلاین جدیدترین پوشاک زنانه، مردانه و بچگانه با تنوع بالا و قیمت مناسب.",

  applicationName: "پوشانا",

  authors: [{ name: "پوشانا" }],

  creator: "پوشانا",

  publisher: "پوشانا",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "پوشانا",
    title: "فروشگاه اینترنتی پوشانا",
    description:
      "خرید آنلاین پوشاک زنانه، مردانه و بچگانه از فروشگاه اینترنتی پوشانا.",
  },

  twitter: {
    card: "summary_large_image",
    title: "فروشگاه اینترنتی پوشانا",
    description:
      "جدیدترین پوشاک زنانه، مردانه و بچگانه را در پوشانا مشاهده کنید.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <ShoppingCartContextProvider>
          <Layout>{children}</Layout>
        </ShoppingCartContextProvider>
      </body>
    </html>
  );
}

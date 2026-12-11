
import {
  Whatsapp,
  Instagram,
  Telegram,
  Linkdin,
  Pintrest,
  Twitter,
} from "@/icons";

import Link from "next/link";
import { publicPath } from "@/utils/path";
import styles from "./footer.module.scss";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      {/* About Poshana */}
      <section
        className={styles.footer__card}
        aria-labelledby="footer-about-title"
      >
        <div>
          <h2 id="footer-about-title">
            <strong className={styles.footer__title}>
              فروشگاه اینترنتی پوشانا
            </strong>
          </h2>

          <p>
            فروشگاه لباس پوشانا اراک مجموعه‌ای کامل برای خرید انواع لباس راحتی،
            بیرونی، زمستانه و تابستانه زنانه، مردانه و بچگانه است. پوشانا با هدف
            عرضه پوشاک باکیفیت و قیمت مناسب فعالیت می‌کند و تلاش دارد تجربه‌ای
            آسان و رضایت‌بخش از خرید اینترنتی لباس را برای مشتریان خود فراهم کند.
          </p>
        </div>

        <div className={styles.footer__address}>
          <div className={styles.footer__enamad}>
            <img
              src={publicPath("/enamad/footer-post.webp")}
              alt="نشان خدمات پستی فروشگاه پوشانا"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className={styles.footer__enamad}>
            <img
              src={publicPath("/enamad/enamad.webp")}
              alt="نماد اعتماد الکترونیکی فروشگاه پوشانا"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className={styles.footer__enamad}>
            <img
              src={publicPath("/enamad/footer-parsian.webp")}
              alt="نشان درگاه پرداخت پارسیان"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      {/* Store Location */}
      <section
        className={styles.footer__card}
        aria-labelledby="footer-location-title"
      >
        <div className={styles.footer__location}>
          <div className="flex flex-col items-center">
            <img
              src={publicPath("/location/Location.webp")}
              alt=""
              loading="lazy"
              decoding="async"
            />

            <h2
              id="footer-location-title"
              className="text-[1.25rem] text-center mt-4"
            >
              آدرس فروشگاه پوشانا در اراک
            </h2>

            <p className="dir-rtl">
              مرکزی، اراک، بین اردیبهشت و خرداد شرقی. فروشگاه لباس پوشانا در شهر
              اراک واقع شده است و از نقاط مختلف شهر قابل دسترسی است.
            </p>
          </div>
        </div>

        <div className={styles.footer__address}>
          <div>
            <img
              src={publicPath("/location/waze.webp")}
              alt="نشان اپلیکیشن مسیریابی ویز"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div>
            <img
              src={publicPath("/location/google-map.webp")}
              alt="نشان گوگل مپ"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div>
            <img
              src={publicPath("/location/neshan.webp")}
              alt="نشان اپلیکیشن مسیریابی نشان"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section
        className={styles.footer__card}
        aria-labelledby="footer-contact-title"
      >
        <div className={styles.footer__location}>
          <div className="flex flex-col items-center">
            <img
              src={publicPath("/location/Calling.webp")}
              alt=""
              loading="lazy"
              decoding="async"
            />

            <h2
              id="footer-contact-title"
              className="text-[1.25rem] text-center mt-4"
            >
              تلفن پشتیبانی پوشانا
            </h2>

            <a
              href="tel:01791013704"
              className="font-bold m-0 text-xl text-[var(--active-text)]"
              aria-label="تماس تلفنی با فروشگاه پوشانا"
              dir="ltr"
            >
              01791013704
            </a>

            <p>
              در صورت بروز هرگونه مشکل یا داشتن سؤال، با شماره پشتیبانی پوشانا
              تماس بگیرید. تیم پشتیبانی آماده پاسخگویی به شماست.
            </p>

            <div className={styles.footer__link}>
              <Link href="/contact">تماس با ما</Link>
            </div>
          </div>
        </div>

        <div>ساعات پاسخگویی: ۸ صبح</div>
      </section>

      {/* Support Links */}
      <section
        className={styles.footer__card}
        aria-labelledby="footer-support-title"
      >
        <div className="flex flex-col mr-[2rem]" dir="rtl">
          <h2
            id="footer-support-title"
            className={styles.footer__title}
          >
            پشتیبانی و خدمات مشتریان
          </h2>

          <ul className="text-right text-[14px] mt-[1rem] list-disc">
            <li>
              <Link href="/contact">تماس با ما</Link>
            </li>
            <li>سؤالات متداول</li>
            <li>گزارش خطای فنی</li>
            <li>پیگیری سفارش‌ها</li>
            <li>پیشنهاد امکانات جدید</li>
          </ul>
        </div>

        <p className="text-xl text-[var(--active-text)] text-center w-full flex justify-center">
          منتظر پیشنهادات و انتقادات شما هستیم
        </p>
      </section>

      {/* Social Media */}
      <div
        className={styles.footer__icons}
        role="group"
        aria-label="شبکه‌های اجتماعی پوشانا"
      >
        <span className={styles.footer__icon} aria-label="واتساپ">
          <span className="w-[30px] h-[30px]">
            <Whatsapp color="#fff" />
          </span>
        </span>

        <span className={styles.footer__icon} aria-label="اینستاگرام">
          <span className="w-[30px] h-[30px]">
            <Instagram color="#fff" />
          </span>
        </span>

        <span className={styles.footer__icon} aria-label="تلگرام">
          <span className="w-[30px] h-[30px]">
            <Telegram color="#fff" />
          </span>
        </span>

        <span
          className={`${styles.footer__icon} ${styles.footer__none}`}
          aria-label="پینترست"
        >
          <span className="w-[30px] h-[30px]">
            <Pintrest color="#fff" />
          </span>
        </span>

        <span className={styles.footer__icon} aria-label="لینکدین">
          <span className="w-[30px] h-[30px]">
            <Linkdin color="#fff" />
          </span>
        </span>

        <span className={styles.footer__icon} aria-label="توییتر">
          <span className="w-[30px] h-[30px]">
            <Twitter color="#fff" />
          </span>
        </span>
      </div>

      <div className="space"></div>

      {/* Copyright and Developer Credit */}
      <div className={styles.footer__copy}>
        <p>© تمامی حقوق متعلق به فروشگاه اینترنتی پوشانا است.</p>

        <p className={styles.footer__developer}>
          <Link
            href="https://rezanikafarin1937.github.io/poyapage"
            target="_blank"
            rel="noopener noreferrer"
          >
            طراحی و توسعه توسط رضا نیک‌آفرین
            {" | "}
            با همکاری <span>پویا پیج</span>
          </Link>
        </p>
      </div>
    </footer>
  );
};

export default Footer;


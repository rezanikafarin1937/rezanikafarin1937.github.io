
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
        aria-label="درباره فروشگاه پوشانا"
      >
        <div>
          <h2>
            <strong className={styles.footer__title}>
              سایت لباس پوشانا
            </strong>
          </h2>

          <p>
            فروشگاه لباس پوشانا اراک مجموعه‌ای کامل و جامع
            برای خرید انواع لباس راحتی، بیرونی، زمستانه و
            تابستانه زنانه، مردانه و بچگانه است. پوشانا با
            هدف عرضه پوشاک باکیفیت و قیمت مناسب فعالیت می‌کند
            و تلاش دارد تجربه‌ای آسان و رضایت‌بخش از خرید
            اینترنتی لباس را برای مشتریان خود فراهم کند.
          </p>
        </div>

        <div className={styles.footer__address}>
          <div className={styles.footer__enamad}>
            <img
              src={publicPath("/enamad/footer-post.png")}
              alt="نشان مربوط به خدمات پستی فروشگاه پوشانا"
              loading="lazy"
            />
          </div>

          <div className={styles.footer__enamad}>
            <img
              src={publicPath("/enamad/enamad.png")}
              alt="نماد اعتماد الکترونیکی فروشگاه پوشانا"
              loading="lazy"
            />
          </div>

          <div className={styles.footer__enamad}>
            <img
              src={publicPath("/enamad/footer-parsian.png")}
              alt="نشان درگاه پرداخت پارسیان"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Store Location */}
      <section
        className={styles.footer__card}
        aria-label="آدرس فروشگاه پوشانا"
      >
        <div className={styles.footer__location}>
          <div className="flex flex-col items-center">
            <img
              src={publicPath("/location/Location.png")}
              alt="موقعیت مکانی فروشگاه پوشانا"
              loading="lazy"
            />

            <h3 className="text-[1.25rem] text-center mt-4">
              مرکزی، اراک، بین اردیبهشت و خرداد شرقی
            </h3>

            <p className="dir-rtl">
              فروشگاه لباس پوشانا در شهر اراک واقع شده است
              و به راحتی از نقاط مختلف شهر قابل دسترسی است.
            </p>
          </div>
        </div>

        <div className={styles.footer__address}>
          <div>
            <img
              src={publicPath("/location/waze.png")}
              alt="مسیریابی فروشگاه پوشانا با ویز"
              loading="lazy"
            />
          </div>

          <div>
            <img
              src={publicPath("/location/google-map.png")}
              alt="مسیریابی فروشگاه پوشانا با گوگل مپ"
              loading="lazy"
            />
          </div>

          <div>
            <img
              src={publicPath("/location/neshan.png")}
              alt="مسیریابی فروشگاه پوشانا با نشان"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section
        className={styles.footer__card}
        aria-label="اطلاعات تماس و پشتیبانی پوشانا"
      >
        <div className={styles.footer__location}>
          <div>
            <div className="flex flex-col items-center">

              <img
                src={publicPath("/location/Calling.png")}
                alt="تماس با پشتیبانی پوشانا"
                loading="lazy"
              />

              <h3 className="text-[1.25rem] text-center mt-4">
                تلفن پشتیبانی
              </h3>

              <a
                href="tel:01791013704"
                className="font-bold m-0 text-xl text-[var(--active-text)]"
                aria-label="تماس تلفنی با فروشگاه پوشانا"
                dir="ltr"
              >
                01791013704
              </a>

              <p>
                در صورت بروز هرگونه مشکل یا داشتن سؤال،
                با شماره پشتیبانی پوشانا تماس بگیرید.
                تیم پشتیبانی آماده پاسخگویی به شماست.
              </p>

              <div className={styles.footer__link}>
                <Link href="/contact">
                  تماس با ما
                </Link>
              </div>

            </div>
          </div>
        </div>

        <div>
          ساعات پاسخگویی: ۸ صبح
        </div>
      </section>

      {/* Support Links */}
      <section
        className={styles.footer__card}
        aria-label="لینک‌های پشتیبانی فروشگاه پوشانا"
      >
        <div className="flex flex-col mr-[2rem]" dir="rtl">

          <h3 className={styles.footer__title}>
            <strong>پشتیبانی و خدمات مشتریان</strong>
          </h3>

          <ul className="text-right text-[14px] mt-[1rem] list-disc">

            <li className="cursor-pointer">
              <Link href="/contact">
                تماس با ما
              </Link>
            </li>

            <li>
              سوالات متداول
            </li>

            <li>
              گزارش خطای فنی
            </li>

            <li>
              پیگیری سفارش‌ها
            </li>

            <li>
              پیشنهاد امکانات جدید
            </li>

          </ul>
        </div>

        <p className="text-xl text-[var(--active-text)] text-center w-full flex justify-center">
          منتظر پیشنهادات و انتقادات شما هستیم
        </p>
      </section>

      {/* Social Media */}
      <div
        className={styles.footer__icons}
        aria-label="شبکه‌های اجتماعی پوشانا"
      >
        <span className={styles.footer__icon}>
          <span className="w-[30px] h-[30px]">
            <Whatsapp color="#fff" />
          </span>
        </span>

        <span className={styles.footer__icon}>
          <span className="w-[30px] h-[30px]">
            <Instagram color="#fff" />
          </span>
        </span>

        <span className={styles.footer__icon}>
          <span className="w-[30px] h-[30px]">
            <Telegram color="#fff" />
          </span>
        </span>

        <span className={styles.footer__icon}>
          <span className="w-[30px] h-[30px]">
            <Pintrest color="#fff" />
          </span>
        </span>

        <span className={styles.footer__icon}>
          <span className="w-[30px] h-[30px]">
            <Linkdin color="#fff" />
          </span>
        </span>

        <span className={styles.footer__icon}>
          <span className="w-[30px] h-[30px]">
            <Twitter color="#fff" />
          </span>
        </span>
      </div>

      <div className="space"></div>

      {/* Copyright and Developer Credit */}
      <div className={styles.footer__copy}>

        <p>
          ©️ تمامی حقوق متعلق به فروشگاه اینترنتی پوشانا است.
        </p>

        <p>
          طراحی و توسعه توسط{" "}
          <Link
            href="https://rezanikafarin1937.github.io/resume/"
            target="_blank"
            rel="noopener noreferrer"
          >
            رضا نیک‌آفرین
          </Link>

          {" | "}

          با همکاری <span>پویا پیج</span>
        </p>

      </div>

    </footer>
  );
};

export default Footer;


import {
  Shirt,
  Heart,
  ShoppingBag,
  Sparkles,
} from "lucide-react";

import styles from "./WhyPoshana.module.scss";

const features = [
  {
    id: 1,
    icon: Shirt,
    title: "تنوع در انتخاب",
    description:
      "مدل‌های متنوع پوشاک برای سلیقه‌ها و استایل‌های متفاوت.",
  },
  {
    id: 2,
    icon: Heart,
    title: "انتخابی از روی سلیقه",
    description:
      "لباس‌هایی برای ساختن استایلی که به شخصیت شما نزدیک‌تر است.",
  },
  {
    id: 3,
    icon: ShoppingBag,
    title: "خرید آسان",
    description:
      "محصولات مورد علاقه‌تان را به‌سادگی بررسی و انتخاب کنید.",
  },
  {
    id: 4,
    icon: Sparkles,
    title: "توجه به زیبایی",
    description:
      "جزئیات کوچک، تفاوت‌های بزرگ در استایل و ظاهر شما می‌سازند.",
  },
];

const WhyPoshana = () => {
  return (
    <section
      className={styles.whyPoshana}
      aria-labelledby="why-poshana-title"
    >
      <div className={styles.container}>
        <div className={styles.heading}>
          <span className={styles.subtitle}>
            WHY POSHANA
          </span>

          <h2 id="why-poshana-title">
            چرا <span>پوشانا</span>؟
          </h2>

          <p>
            پوشانا، همراه شما برای انتخاب استایلی زیبا،
            متناسب با سلیقه و شخصیت شما.
          </p>
        </div>

        <div className={styles.features}>
          {features.map(({ id, icon: Icon, title, description }) => (
            <article className={styles.card} key={id}>
              <div className={styles.icon}>
                <Icon size={27} strokeWidth={1.7} />
              </div>

              <h3>{title}</h3>

              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyPoshana;

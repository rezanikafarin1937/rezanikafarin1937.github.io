
import styles from "./frameimage.module.scss";
import { publicPath } from "@/utils/path";

const SmallSlider = () => {
  return (
    <div className={styles.parent}>
      <div className={styles.parent__item}>
        <img
          src={publicPath("/active-slider/5.webp")}
          alt="مجموعه پوشاک زنانه، مردانه و بچگانه فروشگاه پوشانا"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className={styles.parent__item}>
        <img
          src={publicPath("/active-slider/6.webp")}
          alt="جدیدترین مدل‌های لباس و پوشاک در فروشگاه اینترنتی پوشانا"
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  );
};

export default SmallSlider;

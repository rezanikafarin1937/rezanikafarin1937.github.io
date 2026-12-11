
import {
  HomeDelivery,
  Payment,
  ReturnProduct,
  Support,
} from "@/icons";

import styles from "./guarantee.module.scss";

const Guarantee = () => {
  return (
    <div className={styles.parent}>
      <div className={styles.parent__item}>
        <div className={styles.parent__icon} aria-hidden="true">
          <HomeDelivery color="var(--active-text)" />
        </div>
        <p>تحویل درب منزل</p>
      </div>

      <div className={styles.parent__item}>
        <div className={styles.parent__icon} aria-hidden="true">
          <Payment color="var(--active-text)" />
        </div>
        <p>امکان پرداخت در محل</p>
      </div>

      <div className={styles.parent__item}>
        <div className={styles.parent__icon} aria-hidden="true">
          <ReturnProduct color="var(--active-text)" />
        </div>
        <p>ضمانت بازگشت کالا</p>
      </div>

      <div className={styles.parent__item}>
        <div className={styles.parent__icon} aria-hidden="true">
          <Support color="var(--active-text)" />
        </div>
        <p>پشتیبانی آنلاین و تلفنی</p>
      </div>
    </div>
  );
};

export default Guarantee;

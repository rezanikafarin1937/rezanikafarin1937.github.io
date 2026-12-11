import Link from "next/link";
import { publicPath } from "@/utils/path";
import styles from "./logo.module.scss";

const Logo = () => {
  return (
    <div className={styles.parent}>
      <Link href="/" aria-label="صفحه اصلی فروشگاه پوشانا">
        <img
          src={publicPath("/logo/logo.png")}
          alt="لوگوی فروشگاه اینترنتی پوشانا"
          title="پوشانا"
        />
      </Link>
    </div>
  );
};

export default Logo;

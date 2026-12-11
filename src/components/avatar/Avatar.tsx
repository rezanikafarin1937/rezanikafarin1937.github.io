
import Link from "next/link";
import styles from "./avatar.module.scss";
import { IUsagesProps } from "../fetch-usage/fetchUsage";
import { publicPath } from "@/utils/path";

const Avatar = (data: IUsagesProps) => {
  return (
    <div className={styles.parent}>
      <Link
        href={`/usage?title=${encodeURIComponent(data.title)}`}
        className={styles.parent__avatar}
        aria-label={`مشاهده محصولات ${data.title}`}
      >
        <img
          src={publicPath(`/usage/${data.image}`)}
          alt={`دسته‌بندی ${data.title} در فروشگاه پوشاک پوشانا`}
          loading="lazy"
          decoding="async"
        />
      </Link>

      <p>
        <Link href={`/usage?title=${encodeURIComponent(data.title)}`}>
          {data.title}
        </Link>
      </p>
    </div>
  );
};

export default Avatar;



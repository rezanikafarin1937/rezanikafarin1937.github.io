import { publicPath } from "@/utils/path";
import styles from "./logo.module.scss";

const Logo = () => {
  return (
    <div className={styles.parent}>
     <img src={publicPath("/logo/logo.png")} alt="سایت لباس و کفش پوشانا" />
    </div>
  )
}

export default Logo

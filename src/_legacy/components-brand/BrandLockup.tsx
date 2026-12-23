import { ForScaleMark } from "./ForScaleMark";
import styles from "./BrandLockup.module.css";

type Props = {
  tone?: "light" | "dark";
};

export function BrandLockup({ tone = "light" }: Props) {
  return (
    <span className={`${styles.lockup} ${tone === "dark" ? styles.dark : ""}`}>
      <ForScaleMark className={styles.mark} />
      <span className={styles.name}>ForScale</span>
    </span>
  );
}

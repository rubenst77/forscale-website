import Image from "next/image";
import styles from "./HeroBackground.module.css";

export function HeroBackground() {
  return (
    <div className={styles.wrap} aria-hidden>
      <div className={styles.image}>
        <Image
          src="/hero-abstract.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className={styles.img}
        />
      </div>
      <div className={styles.scrim} />
    </div>
  );
}

import styles from "./HeroBackground.module.css";

const DESKTOP_SRC = "/hero-abstract.png";
const DESKTOP_WIDTH = 1717;
const MOBILE_SRC = "/hero-abstract-mobile.png";
const MOBILE_WIDTH = 1080;

export function HeroBackground() {
  return (
    <div className={styles.wrap} aria-hidden>
      <div className={styles.image}>
        <picture className={styles.picture}>
          <source media="(max-width: 1080px)" srcSet={MOBILE_SRC} />
          <img
            src={DESKTOP_SRC}
            srcSet={`${DESKTOP_SRC} ${DESKTOP_WIDTH}w`}
            sizes={`(max-width: 1080px) ${MOBILE_WIDTH}px, ${DESKTOP_WIDTH}px`}
            alt=""
            className={styles.img}
            decoding="async"
            fetchPriority="high"
          />
        </picture>
      </div>
      <div className={styles.scrim} />
    </div>
  );
}

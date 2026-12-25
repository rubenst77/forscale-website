import styles from "./HeroBackground.module.css";

const DESKTOP_1X = "/hero-abstract.png";
const DESKTOP_2X = "/hero-abstract@2x.png";
const DESKTOP_WIDTH = 1717;
const DESKTOP_WIDTH_2X = 3434;

const MOBILE_1X = "/hero-abstract-mobile.png";
const MOBILE_2X = "/hero-abstract-mobile@2x.png";
const MOBILE_WIDTH = 1080;
const MOBILE_WIDTH_2X = 2160;

export function HeroBackground() {
  return (
    <div className={styles.wrap} aria-hidden>
      <div className={styles.image}>
        <picture className={styles.picture}>
          <source
            media="(max-width: 1080px)"
            srcSet={`${MOBILE_1X} ${MOBILE_WIDTH}w, ${MOBILE_2X} ${MOBILE_WIDTH_2X}w`}
            sizes="100vw"
          />
          <img
            src={DESKTOP_1X}
            srcSet={`${DESKTOP_1X} ${DESKTOP_WIDTH}w, ${DESKTOP_2X} ${DESKTOP_WIDTH_2X}w`}
            sizes="100vw"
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

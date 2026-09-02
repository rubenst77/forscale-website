import { BookingButton } from "@/components/layout/BookingButton";
import { HeroVisual } from "./HeroVisual";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.atmosphere} aria-hidden>
        <span className={styles.wash} />
        <span className={styles.glow} />
        <span className={styles.grain} />
      </div>

      <div className={`container-wide ${styles.shell}`}>
        <div className={styles.inner}>
          <div className={styles.copy}>
            <h1 id="hero-heading" className={styles.headline}>
              <span className={styles.lineOne}>AI that helps your business</span>
              <span className={styles.lineTwo}>move faster.</span>
            </h1>
            <p className={styles.lead}>
              We build intelligent systems, smart websites and AI-driven automations
              that help businesses work better, convert more leads and connect their
              operations.
            </p>
            <p className={styles.meta}>
              Automation, intelligent websites, and the workflows already running
              your company — connected.
            </p>
            <div className={styles.actions}>
              <BookingButton>Book a free consultation</BookingButton>
              <a href="#solutions" className="btn btn-outline">
                Explore solutions
              </a>
            </div>
          </div>

          <HeroVisual />
        </div>
      </div>
    </section>
  );
}

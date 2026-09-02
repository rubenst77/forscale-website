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

      <div className={`container-wide ${styles.inner}`}>
        <div className={styles.copy}>
          <h1 id="hero-heading" className={styles.headline}>
            AI that helps your business{" "}
            <span className={styles.accent}>move faster.</span>
          </h1>
          <p className={styles.lead}>
            We build intelligent systems, smart websites and AI-driven automations
            that help businesses work better, convert more leads and connect their
            operations.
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
    </section>
  );
}

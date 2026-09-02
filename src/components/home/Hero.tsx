import { BookingButton } from "@/components/layout/BookingButton";
import { HeroBackground } from "./HeroBackground";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <HeroBackground />

      <div className={`container-wide ${styles.content}`}>
        <div className={styles.copy}>
          <h1 id="hero-heading" className={styles.headline}>
            <span className={styles.line}>AI that helps</span>
            <span className={styles.line}>your business</span>
            <span className={`${styles.line} ${styles.lineAccent}`}>move faster.</span>
          </h1>
          <p className={styles.lead}>
            We build intelligent systems, smart websites and AI-driven automations
            that help businesses work better, convert more leads and connect their
            operations.
          </p>
          <p className={styles.meta}>
            Automation, intelligent websites and connected workflows for growing
            businesses.
          </p>
          <div className={styles.actions}>
            <BookingButton>Book a free consultation</BookingButton>
            <a href="#solutions" className="btn btn-outline">
              Explore solutions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

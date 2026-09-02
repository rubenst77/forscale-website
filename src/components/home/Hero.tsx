import { BookingButton } from "@/components/layout/BookingButton";
import { HeroVisual } from "./HeroVisual";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.fold} aria-labelledby="hero-heading">
      <div className={styles.atmosphere} aria-hidden>
        <span className={styles.wash} />
        <span className={styles.glow} />
        <span className={styles.grain} />
      </div>

      <div className={`container-wide ${styles.grid}`}>
        <div className={styles.copy}>
          <h1 id="hero-heading" className={styles.headline}>
            <span className={styles.lineOne}>AI built around</span>
            <span className={styles.lineTwo}>the way your</span>
            <span className={styles.lineThree}>business works.</span>
          </h1>
          <p className={styles.lead}>
            We design AI-powered systems that help businesses automate work,
            improve customer experience and connect their operations more
            intelligently.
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
    </section>
  );
}

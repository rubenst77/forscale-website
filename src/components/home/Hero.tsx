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
            <span className={styles.line}>AI that works</span>
            <span className={styles.line}>inside your</span>
            <span className={`${styles.line} ${styles.lineAccent}`}>business.</span>
          </h1>
          <p className={styles.lead}>
            We build intelligent systems that connect your data, automate work
            and create better digital experiences for your customers and teams.
          </p>
          <div className={styles.actions}>
            <BookingButton>Book a free consultation</BookingButton>
            <a href="#solutions" className="btn btn-outline">
              See what we build
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

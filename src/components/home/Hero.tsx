import { BookingButton } from "@/components/layout/BookingButton";
import { SystemDiagram } from "./SystemDiagram";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={`container-wide ${styles.grid}`}>
        <div className={styles.copy}>
          <h1 id="hero-heading" className={styles.headline}>
            <span className={styles.lineOne}>AI built</span>
            <span className={styles.lineTwo}>into your business.</span>
          </h1>
          <div className={styles.support}>
            <p>
              ForScale integrates AI into Odoo, business workflows and intelligent
              websites for SMEs.
            </p>
            <p>
              We build practical systems that automate work, connect information
              and improve how businesses operate.
            </p>
          </div>
          <div className={styles.actions}>
            <BookingButton>Book a free consultation</BookingButton>
            <a href="#solutions" className="btn btn-outline">
              Explore solutions
            </a>
          </div>
        </div>
        <SystemDiagram />
      </div>
    </section>
  );
}

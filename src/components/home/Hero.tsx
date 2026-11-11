import { BookingButton } from "@/components/layout/BookingButton";
import { CONTACT_EMAIL } from "@/config/booking";
import { hero } from "@/content/home";
import { HeroBackground } from "./HeroBackground";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <HeroBackground />

      <div className={`container-wide ${styles.content}`}>
        <div className={styles.copy}>
          <h1 id="hero-heading" className={styles.headline}>
            {hero.lines.map((line, index) => (
              <span key={line} className={`${styles.line} ${index === hero.lines.length - 1 ? styles.lineAccent : ""}`}>
                {line}{" "}
              </span>
            ))}
          </h1>
          <p className={styles.lead}>
            {hero.lead}
          </p>
          <div className={styles.actions}>
            <BookingButton href="/book">{hero.primaryCta}</BookingButton>
            <a href="#demonstracoes" className="btn btn-outline">
              {hero.secondaryCta}
            </a>
          </div>
          <p className={styles.contactNote}>
            Conversa inicial gratuita de 30 minutos, sem compromisso. Prefere email?{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </p>
        </div>
      </div>
    </section>
  );
}

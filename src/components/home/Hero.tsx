import { BookingButton } from "@/components/layout/BookingButton";
import { CONTACT_EMAIL } from "@/config/booking";
import { getCopy } from "@/content/locales";
import { getRequestLocale } from "@/lib/i18n/request";
import { HeroBackground } from "./HeroBackground";
import styles from "./Hero.module.css";

export async function Hero() {
  const hero = getCopy(await getRequestLocale()).hero;

  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <HeroBackground />

      <div className={`container-wide ${styles.content}`}>
        <div className={styles.copy}>
          <h1 id="hero-heading" className={styles.headline}>
            {hero.lines.map((line, index) => (
              <span key={line} className={`${styles.line} ${index === hero.lines.length - 1 ? styles.lineAccent : ""}`}>
                {line}
              </span>
            ))}
          </h1>
          <p className={styles.lead}>{hero.lead}</p>
          <div className={styles.actions}>
            <BookingButton>{hero.primaryCta}</BookingButton>
            <a href="#demonstracoes" className="btn btn-outline">
              {hero.secondaryCta}
            </a>
          </div>
          <p className={styles.contactNote}>
            {hero.trust} {hero.preferEmail}{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </p>
        </div>
      </div>
    </section>
  );
}

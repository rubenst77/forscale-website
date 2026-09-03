"use client";

import { BookingButton } from "@/components/layout/BookingButton";
import { AnimatedHeadline } from "@/components/motion/AnimatedHeadline";
import { MagneticCta } from "@/components/motion/MagneticCta";
import { Reveal } from "@/components/motion/Reveal";
import { finalCta } from "@/content/home";
import styles from "./FinalCta.module.css";

export function FinalCta() {
  return (
    <section className={styles.section} aria-labelledby="cta-heading">
      <div className={`container ${styles.inner}`}>
        <AnimatedHeadline
          as="h2"
          id="cta-heading"
          className={styles.title}
          lines={[...finalCta.titleLines]}
        />
        <Reveal as="p" className={styles.sub} delay={0.1}>
          {finalCta.sub}
        </Reveal>

        <Reveal className={styles.ctaWrap} delay={0.18}>
          <MagneticCta className={styles.magnetic}>
            <BookingButton className={styles.button}>
              {finalCta.primaryCta} &rarr;
            </BookingButton>
          </MagneticCta>
          <span className={styles.note}>{finalCta.note}</span>
        </Reveal>

        <Reveal className={styles.agenda} delay={0.24}>
          <span className={styles.agendaLabel}>During the meeting we can look at</span>
          <ul className={styles.agendaList}>
            {finalCta.agenda.map((item) => (
              <li key={item} className={styles.agendaItem}>
                <span className={styles.agendaDot} aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

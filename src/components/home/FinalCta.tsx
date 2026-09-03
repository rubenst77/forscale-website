"use client";

import { motion, useReducedMotion } from "motion/react";
import { BookingButton } from "@/components/layout/BookingButton";
import { CONTACT_EMAIL } from "@/config/booking";
import { MagneticCta } from "@/components/motion/MagneticCta";
import { Reveal } from "@/components/motion/Reveal";
import { finalCta } from "@/content/home";
import { fadeUp, riseScale, staggerParent } from "@/lib/motion/variants";
import styles from "./FinalCta.module.css";

function WordHeadline({
  lines,
  id,
}: {
  lines: readonly string[];
  id: string;
}) {
  const reduce = useReducedMotion();
  const lastLineIndex = lines.length - 1;

  if (reduce) {
    return (
      <h2 id={id} className={styles.title}>
        {lines.map((line, i) => (
          <span
            key={line}
            className={`${styles.titleLine} ${i === lastLineIndex ? styles.titleAccent : ""}`}
          >
            {line}
          </span>
        ))}
      </h2>
    );
  }

  return (
    <motion.h2
      id={id}
      className={styles.title}
      variants={staggerParent(0.05, 0.06)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
    >
      {lines.map((line, i) => (
        <span
          key={line}
          className={`${styles.titleLine} ${i === lastLineIndex ? styles.titleAccent : ""}`}
        >
          {line.split(" ").map((word) => (
            <motion.span key={`${line}-${word}`} className={styles.word} variants={fadeUp}>
              {word}
            </motion.span>
          ))}
        </span>
      ))}
    </motion.h2>
  );
}

export function FinalCta() {
  const reduce = useReducedMotion();

  return (
    <motion.section
      className={styles.section}
      aria-labelledby="cta-heading"
      variants={reduce ? undefined : riseScale}
      initial={reduce ? undefined : "hidden"}
      whileInView={reduce ? undefined : "visible"}
      viewport={{ once: true, amount: 0.35 }}
    >
      <div className="container">
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <WordHeadline lines={finalCta.titleLines} id="cta-heading" />
            <Reveal as="p" className={styles.sub} delay={0.1}>
              {finalCta.sub}
            </Reveal>
          </div>

          <Reveal className={styles.ctaBlock} delay={0.18}>
            <MagneticCta className={styles.magnetic}>
              <BookingButton>{finalCta.primaryCta}</BookingButton>
            </MagneticCta>
            <div className={styles.ctaMeta}>
              <a href={`mailto:${CONTACT_EMAIL}`} className={styles.email}>
                {CONTACT_EMAIL}
              </a>
              <span className={styles.note}>{finalCta.note}</span>
            </div>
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
      </div>
    </motion.section>
  );
}

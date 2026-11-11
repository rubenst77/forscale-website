"use client";

import { useSiteCopy } from "@/components/i18n/LocaleProvider";
import { SectionShell } from "@/components/motion/SectionShell";
import styles from "./WorkingTogether.module.css";

export function WorkingTogether() {
  const { working } = useSiteCopy();

  return (
    <SectionShell
      id="como-trabalhamos"
      eyebrow={working.eyebrow}
      titleLines={working.titleLines}
      headingId="working-heading"
    >
      <ol className={styles.steps}>
        {working.steps.map((step, index) => (
          <li key={step.title}>
            <span className={styles.number}>0{index + 1}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
      <div className={styles.faq}>
        <h3>{working.faqTitle}</h3>
        {working.questions.map(({ question, answer }) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </SectionShell>
  );
}

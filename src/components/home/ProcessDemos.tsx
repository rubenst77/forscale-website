"use client";

import { useSiteCopy } from "@/components/i18n/LocaleProvider";
import { SectionShell } from "@/components/motion/SectionShell";
import styles from "./ProcessDemos.module.css";

export function ProcessDemos() {
  const { processDemos } = useSiteCopy();

  return (
    <SectionShell
      id="demonstracoes"
      eyebrow={processDemos.eyebrow}
      titleLines={processDemos.titleLines}
      sub={processDemos.sub}
      headingId="demos-heading"
    >
      <div className={styles.grid}>
        {processDemos.examples.map((example) => (
          <article key={example.id} className={styles.card}>
            <h3>{example.title}</h3>
            <p>{example.text}</p>
            <a href={`/demos/index.html#${example.id}`}>{example.cta}</a>
          </article>
        ))}
      </div>
      <p className={styles.note}>{processDemos.note}</p>
    </SectionShell>
  );
}

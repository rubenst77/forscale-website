import theme from "@/components/pt/theme.module.css";
import { home } from "@/content/pt/site";
import { ArrowDownIcon } from "./icons";
import styles from "./pillars.module.css";

export function Pillars() {
  return (
    <section id="pilares" className={styles.pillars} aria-labelledby="pillars-title">
      <div className={`${theme.shell} ${theme.grid} ${styles.grid}`}>
        <h2 id="pillars-title" className={`${theme.h2} ${styles.title}`} data-reveal="title">
          {home.pillarsTitle}
        </h2>
        <ol className={styles.list} data-reveal="rules">
          {home.pillars.map((pillar, index) => (
            <li key={pillar.anchor}>
              <span className={styles.rule} data-rule aria-hidden="true" />
              <a href={`#${pillar.anchor}`} className={styles.row}>
                <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
                <span className={styles.name}>{pillar.title}</span>
                <span className={styles.benefit}>{pillar.benefit}</span>
                <ArrowDownIcon className={styles.arrow} />
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

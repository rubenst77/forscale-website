import Image from "next/image";
import theme from "@/components/pt/theme.module.css";
import { home } from "@/content/pt/site";
import { ConnectionsPanel } from "./demos/ConnectionsPanel";
import styles from "./method.module.css";

function Step({ index, className }: { index: number; className: string }) {
  const step = home.steps[index];
  return (
    <div className={`${styles.step} ${className}`}>
      <span className={styles.number}>{index + 1}</span>
      <h3 className={theme.h3}>{step.title}</h3>
      <p>{step.text}</p>
    </div>
  );
}

export function Method() {
  return (
    <section className={theme.section} aria-labelledby="method-title">
      <div className={`${theme.shell} ${theme.grid} ${styles.grid}`}>
        <h2 id="method-title" className={`${theme.h2} ${styles.title}`} data-reveal="title">
          {home.methodTitle}
        </h2>

        <div className={styles.first}>
          <div className={styles.photo} data-reveal="photo">
            <Image src="/home/diagnostico.webp" alt={home.diagnosisImageAlt} fill sizes="(max-width: 899px) 100vw, 55vw" />
          </div>
          <Step index={0} className={styles.stepFirst} />
        </div>

        <div className={styles.second}>
          <ConnectionsPanel />
          <Step index={1} className={styles.stepSecond} />
        </div>

        <Step index={2} className={styles.stepThird} />
        <div className={`${styles.photo} ${styles.training}`} data-reveal="photo">
          <Image src="/home/formacao.webp" alt={home.trainingImageAlt} fill sizes="(max-width: 899px) 100vw, 70vw" />
        </div>
      </div>
    </section>
  );
}

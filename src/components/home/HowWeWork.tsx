import { processSteps } from "@/content/site";
import styles from "./HowWeWork.module.css";

export function HowWeWork() {
  return (
    <section id="process" className={styles.section} aria-labelledby="process-heading">
      <div className="container">
        <h2 id="process-heading">How we work</h2>
        <ol className={styles.list}>
          {processSteps.map((step) => (
            <li key={step.index}>
              <p className={`mono ${styles.index}`}>{step.index}</p>
              <h3>{step.title}</h3>
              <p className={styles.text}>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

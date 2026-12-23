"use client";

import { motion, useReducedMotion } from "motion/react";
import styles from "./page.module.css";

type Step = { title: string; text: string };

export function MethodList({ title, steps }: { title: string; steps: Step[] }) {
  const reduce = useReducedMotion();

  return (
    <section className={styles.method} aria-labelledby="method-heading">
      <h2 id="method-heading">{title}</h2>
      <ol className={styles.methodList}>
        <motion.span
          className={styles.methodLine}
          aria-hidden
          initial={reduce ? false : { scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        />
        {steps.map((step) => (
          <li key={step.title}>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { home } from "@/content/pt/site";
import { useMotionMode } from "./useMotionMode";
import styles from "./method.module.css";

export function Method() {
  const ref = useRef<HTMLElement>(null);
  const mode = useMotionMode();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0.12, 1]);

  return (
    <section ref={ref} className={styles.method} aria-labelledby="method-heading">
      <div className={styles.grid}>
        <div className={styles.intro}>
          <h2 id="method-heading">{home.methodTitle}</h2>
        </div>
        <div className={styles.track}>
          <motion.i aria-hidden="true" style={mode === "static" ? undefined : { scaleY }} />
          <ol>
            {home.steps.map((step, index) => (
              <li key={step.title}>
                <span>0{index + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

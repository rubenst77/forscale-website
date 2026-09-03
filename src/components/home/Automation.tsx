"use client";

import { motion, useReducedMotion } from "motion/react";
import { Fragment, useEffect, useState } from "react";
import { SectionShell } from "@/components/motion/SectionShell";
import { automation } from "@/content/home";
import { ease } from "@/lib/motion/tokens";
import { useInViewActive } from "@/lib/motion/useInViewActive";
import styles from "./Automation.module.css";

const flow = automation.flow;

export function Automation() {
  const reduce = useReducedMotion();
  const { ref, active } = useInViewActive(0.35);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reduce) {
      setStep(flow.length);
      return;
    }
    if (!active) return;

    const timers: ReturnType<typeof setTimeout>[] = [];
    setStep(0);
    for (let i = 1; i <= flow.length; i += 1) {
      timers.push(setTimeout(() => setStep(i), i * 1150));
    }
    // hold on the completed state, then restart
    timers.push(
      setTimeout(() => setStep(0), (flow.length + 1) * 1150 + 2200),
    );
    const loop = setInterval(() => {
      setStep(0);
      for (let i = 1; i <= flow.length; i += 1) {
        timers.push(setTimeout(() => setStep(i), i * 1150));
      }
    }, (flow.length + 1) * 1150 + 2600);

    return () => {
      timers.forEach(clearTimeout);
      clearInterval(loop);
    };
  }, [active, reduce]);

  return (
    <SectionShell
      id="automation"
      eyebrow={automation.eyebrow}
      titleLines={[...automation.titleLines]}
      sub={automation.sub}
      headingId="automation-heading"
    >
      <div className={styles.flow} ref={ref} aria-hidden>
        {flow.map((module, i) => (
          <Fragment key={module.id}>
            <motion.div
              className={`${styles.module} ${step >= i + 1 || (step === 0 && i === 0) ? styles.on : ""}`}
              initial={false}
              animate={{
                opacity: step >= i ? 1 : 0.4,
                y: step === i && step !== 0 ? -4 : 0,
              }}
              transition={{ duration: 0.4, ease: ease.out }}
            >
              <span className={styles.moduleLabel}>{module.label}</span>
              <span className={styles.moduleTitle}>{module.title}</span>
              <span className={styles.moduleBody}>{module.body}</span>
            </motion.div>

            {i < flow.length - 1 ? (
              <div className={styles.connector}>
                <span className={styles.track} />
                <span className={`${styles.fill} ${step > i ? styles.fillOn : ""}`} />
                {!reduce ? (
                  <motion.span
                    className={styles.token}
                    initial={false}
                    animate={step > i ? { x: "100%", opacity: [0, 1, 1, 0] } : { x: "0%", opacity: 0 }}
                    transition={{ duration: 0.55, ease: ease.out }}
                  />
                ) : null}
              </div>
            ) : null}
          </Fragment>
        ))}
      </div>

      <div className={styles.integrations}>
        <span className={styles.integrationsLabel}>We adapt to your stack</span>
        <div className={`${styles.marquee} ${reduce ? styles.marqueeStatic : ""}`}>
          <div className={styles.marqueeTrack}>
            {[...automation.integrations, ...automation.integrations].map((name, i) => (
              <span key={`${name}-${i}`} className={styles.chip}>
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}

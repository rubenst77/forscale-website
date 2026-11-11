"use client";

import { motion, useReducedMotion } from "motion/react";
import { Fragment, useEffect, useState } from "react";
import { useSiteCopy } from "@/components/i18n/LocaleProvider";
import { SectionShell } from "@/components/motion/SectionShell";
import { ease } from "@/lib/motion/tokens";
import { useInViewActive } from "@/lib/motion/useInViewActive";
import styles from "./Automation.module.css";

export function Automation() {
  const reduce = useReducedMotion();
  const { automation, ui } = useSiteCopy();
  const flow = automation.flow;
  const { ref, active } = useInViewActive(0.35);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reduce || !active) return;

    let timers: ReturnType<typeof setTimeout>[] = [];
    const run = () => {
      timers.push(setTimeout(() => setStep(0), 0));
      for (let i = 1; i <= flow.length; i += 1) {
        timers.push(setTimeout(() => setStep(i), i * 1150));
      }
    };
    run();
    const loop = setInterval(run, (flow.length + 1) * 1150 + 2600);

    return () => {
      timers.forEach(clearTimeout);
      timers = [];
      clearInterval(loop);
    };
  }, [active, reduce, flow.length]);

  const activeStep = reduce ? flow.length : step;

  return (
    <SectionShell
      notice={ui.demoNotice}
      id="automation"
      eyebrow={automation.eyebrow}
      titleLines={[...automation.titleLines]}
      sub={automation.sub}
      headingId="automation-heading"
    >
      <div className={styles.flow} ref={ref} aria-hidden lang="pt-PT">
        {flow.map((module, i) => (
          <Fragment key={module.id}>
            <motion.div
              className={`${styles.module} ${activeStep >= i + 1 || (activeStep === 0 && i === 0) ? styles.on : ""}`}
              initial={false}
              animate={{
                opacity: activeStep >= i ? 1 : 0.4,
                y: activeStep === i && activeStep !== 0 ? -6 : 0,
                rotateX: !reduce && activeStep === i && activeStep !== 0 ? 6 : 0,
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
                <span className={`${styles.fill} ${activeStep > i ? styles.fillOn : ""}`} />
                {!reduce ? (
                  <motion.span
                    className={styles.token}
                    initial={false}
                    animate={activeStep > i ? { x: "100%", opacity: [0, 1, 1, 0] } : { x: "0%", opacity: 0 }}
                    transition={{ duration: 0.55, ease: ease.out }}
                  />
                ) : null}
              </div>
            ) : null}
          </Fragment>
        ))}
      </div>

      <div className={styles.integrations}>
        <span className={styles.integrationsLabel}>{automation.integrationsLabel}</span>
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

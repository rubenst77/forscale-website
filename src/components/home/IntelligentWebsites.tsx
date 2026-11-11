"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { useSiteCopy } from "@/components/i18n/LocaleProvider";
import { SectionShell } from "@/components/motion/SectionShell";
import { Tick } from "@/components/motion/Tick";
import { ease } from "@/lib/motion/tokens";
import { clipScale, fadeUp } from "@/lib/motion/variants";
import { useInViewActive } from "@/lib/motion/useInViewActive";
import { Reveal } from "@/components/motion/Reveal";
import styles from "./IntelligentWebsites.module.css";

const TOTAL_STEPS = 10;

export function IntelligentWebsites() {
  const reduce = useReducedMotion();
  const { websites, ui } = useSiteCopy();
  const { ref, active } = useInViewActive(0.35);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reduce || !active) return;

    let timers: ReturnType<typeof setTimeout>[] = [];
    const run = () => {
      timers.push(setTimeout(() => setStep(0), 0));
      for (let i = 1; i <= TOTAL_STEPS; i += 1) {
        timers.push(setTimeout(() => setStep(i), i * 620));
      }
    };
    run();
    const loop = setInterval(run, TOTAL_STEPS * 620 + 3000);

    return () => {
      timers.forEach(clearTimeout);
      timers = [];
      clearInterval(loop);
    };
  }, [active, reduce]);

  const activeStep = reduce ? TOTAL_STEPS : step;
  const selected = activeStep >= 1;
  const showForm = activeStep >= 2;
  const filledFields = showForm ? Math.min(activeStep - 1, websites.form.length) : 0;
  const logCount = activeStep >= 7 ? Math.min(activeStep - 6, websites.systemLog.length) : 0;

  return (
    <SectionShell
      notice={ui.demoNotice}
      id="websites"
      eyebrow={websites.eyebrow}
      titleLines={[...websites.titleLines]}
      sub={websites.sub}
      headingId="websites-heading"
      tone="wash"
    >
      <ul className={styles.chips}>
        {websites.capabilities.map((cap) => (
          <li key={cap} className={styles.chip}>
            {cap}
          </li>
        ))}
      </ul>

      <div className={styles.demo} ref={ref} aria-hidden>
        <Reveal variants={clipScale}>
        <div className={styles.browser}>
          <div className={styles.chrome}>
            <span className={styles.dot} />
            <span className={styles.dot} />
            <span className={styles.dot} />
            <span className={styles.url}>{websites.url}</span>
          </div>

          <div className={styles.viewport}>
            <AnimatePresence mode="wait">
              {!showForm ? (
                <motion.div
                  key="intent"
                  className={styles.screen}
                  initial={reduce ? undefined : { opacity: 0 }}
                  animate={reduce ? undefined : { opacity: 1 }}
                  exit={reduce ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                >
                  <p className={styles.screenTitle}>{websites.intentTitle}</p>
                  <div className={styles.options}>
                    {websites.intentOptions.map((option, i) => (
                      <div
                        key={option}
                        className={`${styles.option} ${selected && i === 0 ? styles.optionSelected : ""}`}
                      >
                        <span className={styles.radio} />
                        {option}
                        {selected && i === 0 ? (
                          <motion.span
                            className={styles.cursor}
                            initial={{ scale: 0.6, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.3, ease: ease.out }}
                            aria-hidden
                          />
                        ) : null}
                      </div>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  className={styles.screen}
                  initial={reduce ? undefined : { opacity: 0, y: 10 }}
                  animate={reduce ? undefined : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: ease.out }}
                >
                  <p className={styles.screenTitle}>{websites.formTitle}</p>
                  <div className={styles.form}>
                    {websites.form.map((field, i) => (
                      <div key={field.label} className={styles.field}>
                        <span className={styles.fieldLabel}>{field.label}</span>
                        <span className={styles.fieldValue}>
                          {i < filledFields ? (
                            <motion.span
                              initial={reduce ? undefined : { opacity: 0 }}
                              animate={reduce ? undefined : { opacity: 1 }}
                              transition={{ duration: 0.3 }}
                            >
                              {field.value}
                            </motion.span>
                          ) : (
                            <span className={styles.caret} />
                          )}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        </Reveal>

        <Reveal variants={fadeUp} delay={0.08}>
        <div className={styles.rail}>
          <span className={styles.railLabel}>{websites.railLabel}</span>
          <ul className={styles.log}>
            {websites.systemLog.map((entry, i) => (
              <li
                key={entry}
                className={`${styles.logItem} ${i < logCount ? styles.logItemOn : ""}`}
              >
                <span className={styles.tick} aria-hidden>
                  <Tick size={18} />
                </span>
                {entry}
              </li>
            ))}
          </ul>
        </div>
        </Reveal>
      </div>
    </SectionShell>
  );
}

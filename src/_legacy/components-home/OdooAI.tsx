"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { useSiteCopy } from "@/components/i18n/LocaleProvider";
import { SectionShell } from "@/components/motion/SectionShell";
import { Tick } from "@/components/motion/Tick";
import { ease } from "@/lib/motion/tokens";
import { blurIn } from "@/lib/motion/variants";
import { useInViewActive } from "@/lib/motion/useInViewActive";
import { Reveal } from "@/components/motion/Reveal";
import styles from "./OdooAI.module.css";

type Beat = "question" | "analysis" | "result";

function leadingCount(text: string): number {
  const match = text.match(/^\d+/);
  return match ? Math.min(Number(match[0]), 8) : 0;
}

export function OdooAI() {
  const reduce = useReducedMotion();
  const { odoo, ui } = useSiteCopy();
  const demos = odoo.demos;
  const { ref, active } = useInViewActive(0.35);
  const [demoIndex, setDemoIndex] = useState(0);
  const [beat, setBeat] = useState<Beat>("question");

  const current = demos[demoIndex];

  useEffect(() => {
    if (reduce || !active) return;

    const timers: ReturnType<typeof setTimeout>[] = [];
    timers.push(setTimeout(() => setBeat("question"), 0));
    timers.push(setTimeout(() => setBeat("analysis"), 1000));
    timers.push(setTimeout(() => setBeat("result"), 1000 + 1400));
    timers.push(
      setTimeout(() => setDemoIndex((v) => (v + 1) % demos.length), 1000 + 1400 + 3400),
    );

    return () => timers.forEach(clearTimeout);
  }, [demoIndex, active, reduce, demos.length]);

  const effectiveBeat: Beat = reduce ? "result" : beat;
  const conceptActive =
    effectiveBeat === "question" ? 0 : effectiveBeat === "analysis" ? 1 : 2;
  const executed = current.action === "executed";
  const ticks = executed ? leadingCount(current.result.headline) : 0;

  return (
    <SectionShell
      notice={ui.demoNotice}
      id="odoo"
      eyebrow={odoo.eyebrow}
      titleLines={[...odoo.titleLines]}
      sub={odoo.sub}
      headingId="odoo-heading"
      tone="dark"
    >
      <Reveal className={styles.panelWrap} variants={blurIn}>
      <div ref={ref}>
        <div className={styles.panel} aria-hidden>
          <div className={styles.bar}>
            <span className={styles.brand}>
              <span className={styles.brandMark} />
              Odoo
              <span className={styles.brandTag}>AI</span>
            </span>
            <span className={styles.concept}>
              {odoo.concept.map((word, i) => (
                <span
                  key={word}
                  className={`${styles.conceptWord} ${i === conceptActive ? styles.conceptOn : ""}`}
                >
                  {word}
                </span>
              ))}
            </span>
          </div>

          <div className={styles.body}>
            <AnimatePresence mode="wait">
              <motion.div
                key={demoIndex}
                initial={reduce ? undefined : { opacity: 0 }}
                animate={reduce ? undefined : { opacity: 1 }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={{ duration: 0.35 }}
              >
                <div className={styles.prompt}>
                  <span className={styles.chevron}>&gt;</span>
                  <span className={styles.question}>{current.question}</span>
                </div>

                <div className={styles.stage}>
                  <AnimatePresence mode="wait">
                    {effectiveBeat === "analysis" ? (
                      <motion.div
                        key="analysis"
                        className={styles.analysis}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <span className={styles.dots}>
                          <span />
                          <span />
                          <span />
                        </span>
                        {current.analysis}
                      </motion.div>
                    ) : null}

                    {effectiveBeat === "result" ? (
                      <motion.div
                        key="result"
                        className={styles.result}
                        initial={reduce ? undefined : { opacity: 0, y: 10 }}
                        animate={reduce ? undefined : { opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, ease: ease.out }}
                      >
                        <div className={`${styles.resultHead} ${executed ? styles.executed : ""}`}>
                          {executed ? (
                            <span className={styles.bigTick}>
                              <Tick size={26} />
                            </span>
                          ) : null}
                          <span className={styles.resultHeadline}>{current.result.headline}</span>
                        </div>
                        <p className={styles.resultDetail}>{current.result.detail}</p>

                        {executed && ticks > 0 ? (
                          <div className={styles.tickRow}>
                            {Array.from({ length: ticks }).map((_, i) => (
                              <motion.span
                                key={i}
                                className={styles.tickChip}
                                initial={reduce ? undefined : { opacity: 0, scale: 0.5 }}
                                animate={reduce ? undefined : { opacity: 1, scale: 1 }}
                                transition={{ duration: 0.3, delay: 0.2 + i * 0.08, ease: ease.out }}
                              >
                                <Tick size={20} />
                              </motion.span>
                            ))}
                          </div>
                        ) : null}
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className={styles.tracker}>
          {demos.map((_, i) => (
            <span
              key={i}
              className={`${styles.trackerDot} ${i === demoIndex ? styles.trackerOn : ""}`}
            />
          ))}
        </div>
      </div>
      </Reveal>
    </SectionShell>
  );
}

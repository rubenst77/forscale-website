"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { useSiteCopy } from "@/components/i18n/LocaleProvider";
import { SectionShell } from "@/components/motion/SectionShell";
import { Reveal } from "@/components/motion/Reveal";
import { ease } from "@/lib/motion/tokens";
import { fadeUp, slideFromLeft, staggerParent } from "@/lib/motion/variants";
import { useCountUp } from "@/lib/motion/useCountUp";
import { useInViewActive } from "@/lib/motion/useInViewActive";
import styles from "./AiIntegration.module.css";

type Phase = "typing" | "analysing" | "result";

export function AiIntegration() {
  const reduce = useReducedMotion();
  const { aiIntegration, ui } = useSiteCopy();
  const demo = aiIntegration.demo;
  const { ref, active } = useInViewActive(0.35);
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("typing");
  const [typed, setTyped] = useState("");

  const current = demo[index];
  const effectivePhase: Phase = reduce ? "result" : phase;
  const effectiveTyped = reduce ? current.question : typed;
  const count = useCountUp(current.count, { start: effectivePhase === "result" });

  useEffect(() => {
    if (reduce || !active) return;

    const question = current.question;
    const timers: ReturnType<typeof setTimeout>[] = [];
    timers.push(
      setTimeout(() => {
        setPhase("typing");
        setTyped("");
      }, 0),
    );

    let i = 0;
    const typer = setInterval(() => {
      i += 1;
      setTyped(question.slice(0, i));
      if (i >= question.length) {
        clearInterval(typer);
        timers.push(setTimeout(() => setPhase("analysing"), 400));
        timers.push(setTimeout(() => setPhase("result"), 400 + 1300));
        timers.push(
          setTimeout(() => setIndex((v) => (v + 1) % demo.length), 400 + 1300 + 4400),
        );
      }
    }, 32);

    return () => {
      clearInterval(typer);
      timers.forEach(clearTimeout);
    };
  }, [index, active, reduce, current.question, demo.length]);

  return (
    <SectionShell
      notice={ui.demoNotice}
      id="ai"
      eyebrow={aiIntegration.eyebrow}
      titleLines={[...aiIntegration.titleLines]}
      sub={aiIntegration.sub}
      headingId="ai-heading"
    >
      <div className={styles.layout} ref={ref}>
        <motion.ul
          className={`${styles.capabilities} ${styles.capList}`}
          variants={reduce ? undefined : staggerParent(0.07)}
          initial={reduce ? undefined : "hidden"}
          whileInView={reduce ? undefined : "visible"}
          viewport={{ once: true, margin: "-12% 0px" }}
        >
          {aiIntegration.capabilities.map((cap) => (
            <motion.li
              key={cap}
              className={styles.capItem}
              variants={reduce ? undefined : slideFromLeft}
            >
              <span className={styles.capDot} aria-hidden />
              {cap}
            </motion.li>
          ))}
        </motion.ul>

        <Reveal className={styles.consoleWrap} as="div" delay={0.1} variants={fadeUp}>
          <div className={styles.console} aria-hidden>
            <div className={styles.consoleBar}>
              <span className={styles.consoleLabel}>{aiIntegration.consoleLabel}</span>
              <span className={styles.consoleLive}>
                <span className={styles.liveDot} /> {aiIntegration.live}
              </span>
            </div>

            <div className={styles.prompt}>
              <span className={styles.chevron}>&gt;</span>
              <span className={styles.question}>
                {effectiveTyped}
                {effectivePhase === "typing" && !reduce ? <span className={styles.cursor} /> : null}
              </span>
            </div>

            <div className={styles.stage}>
              <AnimatePresence mode="wait">
                {effectivePhase === "analysing" ? (
                  <motion.div
                    key="analysing"
                    className={styles.analysing}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <span>{aiIntegration.preparing}</span>
                    <span className={styles.shimmer} />
                  </motion.div>
                ) : null}

                {effectivePhase === "result" ? (
                  <motion.div
                    key={`result-${index}`}
                    className={styles.result}
                    initial={reduce ? undefined : { opacity: 0, y: 10 }}
                    animate={reduce ? undefined : { opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.5, ease: ease.out }}
                  >
                    <div className={styles.resultHead}>
                      <span className={styles.count}>{Math.round(count)}</span>
                      <span className={styles.countLabel}>{current.countLabel}</span>
                    </div>
                    <div className={styles.metricRow}>
                      <span className={styles.metric}>{current.metric}</span>
                      <span className={styles.metricLabel}>{current.metricLabel}</span>
                    </div>
                    <div className={styles.actions}>
                      {current.actions.map((action, ai) => (
                        <motion.span
                          key={action}
                          className={ai === 0 ? styles.actionPrimary : styles.actionGhost}
                          initial={reduce ? undefined : { opacity: 0, x: -8 }}
                          animate={reduce ? undefined : { opacity: 1, x: 0 }}
                          transition={{ duration: 0.4, delay: 0.15 + ai * 0.1, ease: ease.out }}
                        >
                          {action}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </SectionShell>
  );
}

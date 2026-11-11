"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useSiteCopy } from "@/components/i18n/LocaleProvider";
import { Reveal } from "@/components/motion/Reveal";
import { SectionShell } from "@/components/motion/SectionShell";
import type { SiteCopy } from "@/content/locales";
import { ease } from "@/lib/motion/tokens";
import { scaleIn, slideFromLeft } from "@/lib/motion/variants";
import { useCountUp } from "@/lib/motion/useCountUp";
import { useInViewActive } from "@/lib/motion/useInViewActive";
import styles from "./DataDashboards.module.css";

const RevenueChart = dynamic(() => import("./RevenueChart"), {
  ssr: false,
  loading: () => <div className={styles.chartLoading} aria-hidden />,
});

type Metric = SiteCopy["dataDashboards"]["metrics"][number];

function formatMetric(value: number, metric: Metric) {
  const prefix = "prefix" in metric ? metric.prefix : "";
  const suffix = "suffix" in metric ? metric.suffix : "";
  if (metric.format === "compact") {
    if (value >= 1_000_000) return `${prefix}${(value / 1_000_000).toFixed(2)}M`;
    return `${prefix}${Math.round(value / 1000)}K`;
  }
  if (metric.format === "decimal") return `${value.toFixed(1)}${suffix}`;
  return `${Math.round(value)}${suffix}`;
}

function MetricCard({ metric, active }: { metric: Metric; active: boolean }) {
  const value = useCountUp(metric.value, { start: active, duration: 1.2 });
  return (
    <div className={styles.metricCard}>
      <span className={styles.metricValue}>{formatMetric(value, metric)}</span>
      <span className={styles.metricLabel}>{metric.label}</span>
    </div>
  );
}

export function DataDashboards() {
  const reduce = useReducedMotion();
  const { dataDashboards, ui } = useSiteCopy();
  const { ref, active } = useInViewActive(0.3);
  const [queryIndex, setQueryIndex] = useState(0);
  const queries = dataDashboards.queries;
  const currentQuery = queries[queryIndex];

  useEffect(() => {
    if (reduce || !active) return;
    const id = setInterval(() => {
      setQueryIndex((v) => (v + 1) % queries.length);
    }, 6500);
    return () => clearInterval(id);
  }, [reduce, active, queries.length]);

  const highlight = active || reduce ? currentQuery.highlight : null;

  return (
    <SectionShell
      notice={ui.demoNotice}
      id="data"
      eyebrow={dataDashboards.eyebrow}
      titleLines={[...dataDashboards.titleLines]}
      sub={dataDashboards.sub}
      headingId="data-heading"
      tone="wash"
    >
      <div className={styles.layout} ref={ref}>
        <Reveal className={styles.capabilities} as="div" variants={slideFromLeft}>
          <ul className={styles.capList}>
            {dataDashboards.capabilities.map((cap) => (
              <li key={cap} className={styles.capItem}>
                <span className={styles.capDot} aria-hidden />
                {cap}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className={styles.panelWrap} as="div" delay={0.1} variants={scaleIn}>
          <div className={styles.panel} aria-hidden>
            <div className={styles.panelHead}>
              <span className={styles.panelTitle}>{dataDashboards.panelTitle}</span>
              <span className={styles.caption}>{dataDashboards.caption}</span>
            </div>

            <div className={styles.metrics}>
              {dataDashboards.metrics.map((metric) => (
                <MetricCard key={metric.label} metric={metric} active={active || !!reduce} />
              ))}
            </div>

            <div className={styles.chartBlock}>
              <div className={styles.chartHead}>
                <span className={styles.chartLabel}>{dataDashboards.chartLabel}</span>
                <span className={styles.yoy}>{dataDashboards.yoy}</span>
              </div>
              <RevenueChart
                data={dataDashboards.revenueByMarket}
                highlight={highlight}
                animate={active && !reduce}
              />
            </div>

            <div className={styles.ask}>
              <div className={styles.askPrompt}>
                <span className={styles.askChevron}>{dataDashboards.askLabel}</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={queryIndex}
                    className={styles.askQuestion}
                    initial={reduce ? undefined : { opacity: 0, y: 6 }}
                    animate={reduce ? undefined : { opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.4, ease: ease.out }}
                  >
                    &ldquo;{currentQuery.question}&rdquo;
                  </motion.span>
                </AnimatePresence>
              </div>

              <AnimatePresence mode="wait">
                <motion.ul
                  key={queryIndex}
                  className={styles.insight}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  variants={{
                    hidden: {},
                    visible: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
                    exit: { opacity: 0, transition: { duration: 0.2 } },
                  }}
                >
                  {currentQuery.insight.map((line, i) => (
                    <motion.li
                      key={line}
                      className={i === 0 ? styles.insightLead : styles.insightLine}
                      variants={{
                        hidden: reduce ? {} : { opacity: 0, x: -8 },
                        visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: ease.out } },
                      }}
                    >
                      {line}
                    </motion.li>
                  ))}
                </motion.ul>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </SectionShell>
  );
}

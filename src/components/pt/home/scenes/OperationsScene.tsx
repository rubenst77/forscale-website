"use client";

import { motion, useTransform, type MotionValue } from "motion/react";
import { home } from "@/content/pt/site";
import { useSceneProgress } from "../useSceneProgress";
import type { MotionMode } from "../useMotionMode";
import styles from "./scenes.module.css";

type Props = {
  scroll: MotionValue<number>;
  mode: MotionMode;
};

const widths = ["72%", "100%", "54%", "84%"];

export function OperationsScene({ scroll, mode }: Props) {
  const { ref, progress } = useSceneProgress(scroll, [0.34, 0.67], mode);
  const travel = useTransform(progress, [0.12, 0.72], ["0%", "92%"]);
  const line = useTransform(progress, [0.08, 0.7], [0, 1]);
  const arrival = useTransform(progress, [0.5, 0.82], [0.35, 1]);
  const status = useTransform(progress, [0.62, 0.9], [0, 1]);

  return (
    <div ref={ref} className={styles.flow}>
      <p className={styles.note}>{home.story.illustrative}</p>
      <div className={styles.flowStage}>
        <article className={styles.panel}>
          <p>{home.story.flowFrom}</p>
          <div className={styles.bars} aria-hidden="true">
            {widths.map((width) => (
              <i key={width} style={{ width }} />
            ))}
          </div>
        </article>
        <div className={styles.bridge} aria-hidden="true">
          <motion.i style={{ scaleX: line }} />
          <motion.b style={{ x: travel }} />
        </div>
        <motion.article className={`${styles.panel} ${styles.arrival}`} style={{ opacity: arrival }}>
          <p>{home.story.flowTo}</p>
          <strong>{home.story.flowStatus}</strong>
          <motion.span style={{ opacity: status }}>{home.story.flowNote}</motion.span>
        </motion.article>
      </div>
    </div>
  );
}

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

export function WebsiteScene({ scroll, mode }: Props) {
  const { ref, progress } = useSceneProgress(scroll, [0.67, 1], mode);
  const clipPath = useTransform(progress, [0.28, 0.72], ["inset(0% 0% 0% 0%)", "inset(7% 24% 7% 24%)"]);
  const settle = useTransform(progress, [0, 0.28], [16, 0]);
  const appOpacity = useTransform(progress, [0.58, 0.82], [0, 1]);
  const rowOpacity = useTransform(progress, [0.72, 0.94], [0, 1]);
  const story = home.story.presence;

  return (
    <div ref={ref} className={styles.studio}>
      <p className={styles.note}>{story.kicker}</p>
      <div className={styles.studioStage}>
        <motion.div className={styles.specimen} style={{ clipPath }}>
          <motion.div className={styles.specimenInner} style={{ y: settle }}>
            <div className={styles.specimenNav}>
              {story.nav.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <h3>{story.title}</h3>
            <p>{story.text}</p>
            <div className={styles.poster} aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <b>{story.action}</b>
          </motion.div>
        </motion.div>
        <motion.aside className={styles.app} style={{ opacity: appOpacity }} aria-hidden="true">
          <p>{story.app}</p>
          <motion.strong style={{ opacity: rowOpacity }}>{story.item}</motion.strong>
        </motion.aside>
      </div>
    </div>
  );
}

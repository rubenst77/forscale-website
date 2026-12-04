"use client";

import Image from "next/image";
import { motion, useTransform, type MotionValue } from "motion/react";
import { home } from "@/content/pt/site";
import { useSceneProgress } from "../useSceneProgress";
import type { MotionMode } from "../useMotionMode";
import styles from "./scenes.module.css";

type Props = {
  scroll: MotionValue<number>;
  mode: MotionMode;
};

export function XLeadScene({ scroll, mode }: Props) {
  const { ref, progress } = useSceneProgress(scroll, [0, 0.34], mode);
  const y = useTransform(progress, [0, 1], ["0%", "-12%"]);
  const emphasis = [
    useTransform(progress, [0, 0.18, 0.42], [1, 1, 0.38]),
    useTransform(progress, [0.18, 0.42, 0.7], [0.38, 1, 0.38]),
    useTransform(progress, [0.48, 0.74], [0.38, 1]),
  ];
  const rules = [
    useTransform(progress, [0.02, 0.2], [0, 1]),
    useTransform(progress, [0.28, 0.48], [0, 1]),
    useTransform(progress, [0.55, 0.78], [0, 1]),
  ];

  return (
    <div ref={ref} className={styles.xlead}>
      <p className={styles.note}>{home.story.illustrative}</p>
      <div className={styles.screen}>
        <div className={styles.shot}>
          <motion.div className={styles.shotMove} style={{ y }}>
            <Image
              src="/xlead-product.webp"
              alt="Interface da XLead, a plataforma de prospeção da ForScale"
              fill
              sizes="(max-width: 980px) 92vw, 46vw"
              priority={false}
            />
          </motion.div>
        </div>
        <div className={styles.beats}>
          {home.story.xlead.map((label, index) => (
            <motion.p key={label} style={{ opacity: emphasis[index] }}>
              <motion.i style={{ scaleX: rules[index] }} />
              <span>0{index + 1}</span>
              {label}
            </motion.p>
          ))}
        </div>
      </div>
    </div>
  );
}

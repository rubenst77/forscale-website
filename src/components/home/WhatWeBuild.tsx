"use client";

import { motion, useReducedMotion } from "motion/react";
import { SectionShell } from "@/components/motion/SectionShell";
import { whatWeBuild } from "@/content/home";
import { dur, ease } from "@/lib/motion/tokens";
import { fadeUp, staggerParent } from "@/lib/motion/variants";
import styles from "./WhatWeBuild.module.css";

export function WhatWeBuild() {
  const reduce = useReducedMotion();

  return (
    <SectionShell
      id="solutions"
      eyebrow={whatWeBuild.eyebrow}
      titleLines={[...whatWeBuild.titleLines]}
      sub={whatWeBuild.sub}
      headingId="what-we-build-heading"
    >
      <div className={styles.gridWrap}>
        <motion.span
          className={styles.rule}
          initial={reduce ? undefined : { scaleX: 0 }}
          whileInView={reduce ? undefined : { scaleX: 1 }}
          viewport={{ once: true, margin: "-12% 0px" }}
          transition={{ duration: dur.slow, ease: ease.out }}
          aria-hidden
        />
        <motion.ul
          className={styles.grid}
          variants={reduce ? undefined : staggerParent(0.1, 0.1)}
          initial={reduce ? undefined : "hidden"}
          whileInView={reduce ? undefined : "visible"}
          viewport={{ once: true, margin: "-12% 0px" }}
        >
          {whatWeBuild.items.map((item) => (
            <motion.li
              key={item.id}
              className={styles.item}
              variants={reduce ? undefined : fadeUp}
            >
              <a href={`#${item.id}`} className={styles.link}>
                <span className={styles.index}>{item.index}</span>
                <span className={styles.title}>{item.title}</span>
                <span className={styles.text}>{item.text}</span>
                <span className={styles.arrow} aria-hidden>
                  &rarr;
                </span>
              </a>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </SectionShell>
  );
}

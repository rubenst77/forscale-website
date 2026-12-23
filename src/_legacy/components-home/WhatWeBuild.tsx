"use client";

import { motion, useReducedMotion } from "motion/react";
import { useSiteCopy } from "@/components/i18n/LocaleProvider";
import { SectionShell } from "@/components/motion/SectionShell";
import { riseScale, staggerParent } from "@/lib/motion/variants";
import styles from "./WhatWeBuild.module.css";

export function WhatWeBuild() {
  const reduce = useReducedMotion();
  const { whatWeBuild } = useSiteCopy();

  return (
    <SectionShell
      id="solutions"
      eyebrow={whatWeBuild.eyebrow}
      titleLines={[...whatWeBuild.titleLines]}
      sub={whatWeBuild.sub}
      headingId="what-we-build-heading"
      tone="wash"
    >
      <motion.ul
        className={styles.grid}
        variants={reduce ? undefined : staggerParent(0.1, 0.08)}
        initial={reduce ? undefined : "hidden"}
        whileInView={reduce ? undefined : "visible"}
        viewport={{ once: true, margin: "-12% 0px" }}
      >
        {whatWeBuild.items.map((item) => (
          <motion.li
            key={item.id}
            className={styles.item}
            variants={reduce ? undefined : riseScale}
          >
            <a href={`#${item.id}`} className={styles.link}>
              <span className={styles.index}>{item.index}</span>
              <span className={styles.title}>{item.title}</span>
              <span className={styles.text}>{item.text}</span>
            </a>
          </motion.li>
        ))}
      </motion.ul>
    </SectionShell>
  );
}

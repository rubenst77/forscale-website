"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ElementType, ReactNode } from "react";
import { maskUp, staggerParent } from "@/lib/motion/variants";
import styles from "./AnimatedHeadline.module.css";

type AnimatedHeadlineProps = {
  lines: ReactNode[];
  as?: ElementType;
  className?: string;
  lineClassName?: string;
  stagger?: number;
  delayChildren?: number;
  id?: string;
};

export function AnimatedHeadline({
  lines,
  as = "h2",
  className,
  lineClassName,
  stagger = 0.1,
  delayChildren = 0,
  id,
}: AnimatedHeadlineProps) {
  const reduce = useReducedMotion();
  const Tag = as;

  if (reduce) {
    return (
      <Tag id={id} className={className}>
        {lines.map((line, i) => (
          <span key={i} className={`${styles.line} ${lineClassName ?? ""}`}>
            {line}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <motion.span
      className={className}
      style={{ display: "block" }}
      variants={staggerParent(stagger, delayChildren)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-12% 0px" }}
      // Render as the requested tag while keeping motion on a span-based element
      role="heading"
      aria-level={typeof as === "string" && /^h[1-6]$/.test(as) ? Number(as[1]) : undefined}
      id={id}
    >
      {lines.map((line, i) => (
        <span key={i} className={styles.mask}>
          <motion.span
            variants={maskUp}
            className={`${styles.line} ${lineClassName ?? ""}`}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

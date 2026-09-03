import type { Variants } from "motion/react";
import { dur, ease } from "./tokens";

const easeOut = ease.out;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: dur.base, ease: easeOut },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: dur.base, ease: easeOut },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: dur.base, ease: easeOut },
  },
};

// Inner element for a clip-mask line reveal (used inside an overflow-hidden wrapper)
export const maskUp: Variants = {
  hidden: { y: "108%" },
  visible: {
    y: "0%",
    transition: { duration: dur.slow, ease: easeOut },
  },
};

export const staggerParent = (stagger = 0.09, delayChildren = 0): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren },
  },
});

export const drawPath: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: { pathLength: { duration: dur.slow, ease: easeOut }, opacity: { duration: 0.2 } },
  },
};

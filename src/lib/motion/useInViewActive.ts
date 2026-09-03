"use client";

import { useInView } from "motion/react";
import { useRef } from "react";

/**
 * Returns a ref and whether the element is currently in view.
 * Looping demos use this to only animate while visible.
 */
export function useInViewActive(amount: number = 0.4) {
  const ref = useRef<HTMLDivElement>(null);
  const active = useInView(ref, { amount, margin: "-8% 0px" });
  return { ref, active };
}

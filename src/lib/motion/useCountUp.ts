"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

type Options = {
  duration?: number;
  start?: boolean;
};

/**
 * Animates a number from 0 to `target` once `start` becomes true.
 * Respects reduced motion by jumping straight to the target.
 */
export function useCountUp(target: number, { duration = 1.1, start = true }: Options = {}) {
  const reduce = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    if (reduce) {
      setValue(target);
      return;
    }

    let raf = 0;
    let startTime: number | null = null;
    const ease = (t: number) => 1 - Math.pow(1 - t, 3);

    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const elapsed = (now - startTime) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      setValue(target * ease(progress));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setValue(target);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, start, reduce]);

  return value;
}

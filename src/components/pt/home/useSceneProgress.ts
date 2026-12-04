"use client";

import { animate, useInView, useMotionValue, useMotionValueEvent, useTransform, type MotionValue } from "motion/react";
import { useLayoutEffect, useRef } from "react";
import type { MotionMode } from "./useMotionMode";

export function useSceneProgress(
  scroll: MotionValue<number>,
  range: readonly [number, number],
  mode: MotionMode,
) {
  const progress = useMotionValue(0);
  const local = useTransform(scroll, [range[0], range[1]], [0, 1]);
  const modeRef = useRef(mode);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  modeRef.current = mode;

  useMotionValueEvent(local, "change", (value) => {
    if (modeRef.current === "scrub") progress.set(value);
  });

  useLayoutEffect(() => {
    if (mode === "static") {
      progress.set(1);
      return;
    }
    if (mode === "scrub") progress.set(local.get());
  }, [local, mode, progress]);

  useLayoutEffect(() => {
    if (mode !== "autoplay" || !inView) return;
    progress.set(0);
    const controls = animate(progress, 1, { duration: 2.5, ease: [0.22, 1, 0.36, 1] });
    return () => controls.stop();
  }, [inView, mode, progress]);

  return { ref, progress };
}

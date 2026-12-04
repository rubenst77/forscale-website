"use client";

import { useSyncExternalStore } from "react";

export type MotionMode = "scrub" | "autoplay" | "static";

function subscribe(onChange: () => void) {
  const width = window.matchMedia("(max-width: 980px)");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  width.addEventListener("change", onChange);
  motion.addEventListener("change", onChange);
  return () => {
    width.removeEventListener("change", onChange);
    motion.removeEventListener("change", onChange);
  };
}

function snapshot(): MotionMode {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "static";
  if (window.matchMedia("(max-width: 980px)").matches) return "autoplay";
  return "scrub";
}

export function useMotionMode(): MotionMode {
  return useSyncExternalStore(subscribe, snapshot, () => "static");
}

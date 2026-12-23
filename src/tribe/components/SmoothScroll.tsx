"use client";

import { useEffect } from "react";
import Lenis from "lenis";

type LenisHandle = Lenis & { stop: () => void; start: () => void };

export function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    }) as LenisHandle;
    (window as Window & { __lenis?: LenisHandle }).__lenis = lenis;
    document.documentElement.classList.add("lenis");
    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    const onToggle = (event: Event) => {
      const open = Boolean((event as CustomEvent<{ open?: boolean }>).detail?.open);
      if (open) lenis.stop();
      else lenis.start();
    };
    window.addEventListener("nav:toggle", onToggle);

    return () => {
      window.removeEventListener("nav:toggle", onToggle);
      cancelAnimationFrame(frame);
      lenis.destroy();
      document.documentElement.classList.remove("lenis");
      delete (window as Window & { __lenis?: LenisHandle }).__lenis;
    };
  }, []);
  return null;
}

"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type LenisHandle = Lenis & { stop: () => void; start: () => void };

function resetScroll() {
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  window.scrollTo(0, 0);
  const lenis = (window as Window & { __lenis?: LenisHandle }).__lenis;
  lenis?.scrollTo(0, { immediate: true });
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      lenis?.resize();
      ScrollTrigger.refresh();
    });
  });
}

export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const lenis = new Lenis({
      // Follows the wheel closely and settles fast, so the page never feels behind the hand.
      lerp: 0.16,
      smoothWheel: true,
      anchors: true,
    }) as LenisHandle;
    (window as Window & { __lenis?: LenisHandle }).__lenis = lenis;
    document.documentElement.classList.add("lenis");
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const onToggle = (event: Event) => {
      const open = Boolean((event as CustomEvent<{ open?: boolean }>).detail?.open);
      if (open) lenis.stop();
      else lenis.start();
    };
    window.addEventListener("nav:toggle", onToggle);

    return () => {
      window.removeEventListener("nav:toggle", onToggle);
      gsap.ticker.remove(raf);
      lenis.destroy();
      document.documentElement.classList.remove("lenis");
      delete (window as Window & { __lenis?: LenisHandle }).__lenis;
    };
  }, []);

  useEffect(() => {
    resetScroll();
  }, [pathname]);

  useEffect(() => {
    const footer = document.querySelector("#footer");
    const footerH = (footer as HTMLElement | null)?.offsetHeight ?? 600;
    const tween = gsap.fromTo(
      "#footer-tusi",
      { y: 0.12 * footerH, scale: 1.08 },
      {
        y: 0,
        scale: 1,
        ease: "none",
        scrollTrigger: { trigger: "#footer", start: "top bottom", end: "top top", scrub: true },
      },
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [pathname]);

  return null;
}

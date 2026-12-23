"use client";

import { useEffect } from "react";

export function TribeClientEffects() {
  useEffect(() => {
    const root = document.body;
    const rises = Array.from(
      root.querySelectorAll<HTMLElement>('[style*="opacity:0"][style*="translateY(24px)"]'),
    );
    const riseObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
          riseObserver.unobserve(el);
        }
      },
      { threshold: 0.15 },
    );
    rises.forEach((el) => riseObserver.observe(el));

    const header = root.querySelector("header");
    const backdrop = root.querySelector<HTMLElement>(
      '[aria-hidden="true"].pointer-events-none.fixed',
    );
    let scrolled = false;

    const onScroll = () => {
      const next = window.scrollY > 24;
      if (next === scrolled) return;
      scrolled = next;
      if (backdrop) backdrop.style.opacity = scrolled ? "1" : "0";
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      riseObserver.disconnect();
      if (header) header.style.willChange = "";
    };
  }, []);

  return null;
}
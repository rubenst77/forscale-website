"use client";

import { useEffect } from "react";

function animateFadeChars(root: ParentNode) {
  const chars = root.querySelectorAll<HTMLElement>("[data-fade-char]");
  if (chars.length === 0) return;

  const byLine = new Map<Element, HTMLElement[]>();
  for (const el of chars) {
    const line = el.closest(".inline-block")?.parentElement ?? el.parentElement;
    if (!line) continue;
    const list = byLine.get(line) ?? [];
    list.push(el);
    byLine.set(line, list);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const line = entry.target;
        const lineChars = byLine.get(line);
        if (!lineChars) continue;
        lineChars.forEach((node, index) => {
          window.setTimeout(() => {
            node.style.opacity = "1";
            node.style.transform = "translateY(0)";
          }, index * 18);
        });
        observer.unobserve(line);
      }
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.15 },
  );

  for (const line of byLine.keys()) {
    if (line instanceof Element) observer.observe(line);
  }
}

export function TribeClientEffects() {
  useEffect(() => {
    const root = document.body;
    for (const el of root.querySelectorAll<HTMLElement>("[data-fade-char]")) {
      el.style.transition = "opacity 0.45s ease, transform 0.45s ease";
      if (!el.style.transform) el.style.transform = "translateY(0.35em)";
    }
    animateFadeChars(root);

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
      if (header) header.style.willChange = "";
    };
  }, []);

  return null;
}
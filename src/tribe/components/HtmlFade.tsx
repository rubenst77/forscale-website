"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import {
  bindFade,
  hydrateFadeMarkup,
  isAboutScrub,
  isBodyFade,
  type FadeHandle,
} from "@/tribe/components/fadeDom";

type FadeHandleList = FadeHandle[];

function fadeRoots() {
  const roots = new Set<HTMLElement>();
  document.querySelectorAll<HTMLElement>("span.inline-block.whitespace-nowrap").forEach((word) => {
    const parent = word.parentElement;
    if (!parent || parent.closest("[data-fade-skip]")) return;
    if (parent.closest("h1,h2,h3,p,a,button,span") === parent || parent.matches("h1,h2,h3,h4,p,a,button,label,li,span")) {
      roots.add(parent);
    }
  });
  const timeline = document.querySelector("#about-timeline");
  timeline?.querySelectorAll<HTMLElement>("h3, p").forEach((el) => roots.add(el));
  return [...roots].filter((root) => (root.textContent ?? "").trim().length > 0 && !root.querySelector("[data-fade-char]"));
}

export function HtmlFade() {
  const pathname = usePathname();

  useEffect(() => {
    let handles: FadeHandleList = [];
    const timer = window.setTimeout(() => {
      handles = fadeRoots().map((root) => {
        const body = isBodyFade(root);
        const scrub = isAboutScrub(root);
        const aboutTitle = root.tagName === "H1" && /We work with companies|We started Tribe/.test(root.textContent ?? "");
        const display = body ? "inline-block" : "inline";
        const unrevealed = aboutTitle ? 1 : scrub ? 0.1 : 0;
        hydrateFadeMarkup(root, unrevealed, display);
        if (aboutTitle) return { kill: () => undefined };
        const inView = root.getBoundingClientRect().top < window.innerHeight * 0.92;
        return bindFade(root, {
          mode: scrub ? "scrub" : inView ? "intro" : "reveal",
          colorFlash: !scrub,
          unrevealedOpacity: unrevealed,
          display,
          bandBottom: body ? 0.85 : 0.75,
          staggerSpread: body ? 0.35 : 0.325,
          charDuration: body ? 0.3 : 0.175,
          scrubStart: scrub ? 0.6 : undefined,
          scrubEnd: scrub ? 0.62 : undefined,
          scrubEndMode: scrub ? "bottom" : undefined,
        });
      });
    }, 0);

    return () => {
      window.clearTimeout(timer);
      handles.forEach((handle) => handle.kill());
    };
  }, [pathname]);

  return null;
}

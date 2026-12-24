"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FadeChars } from "@/tribe/components/FadeChars";
import { Lissajous, type LissajousProps } from "@/tribe/components/Lissajous";

gsap.registerPlugin(ScrollTrigger);

const FIGURES: LissajousProps[] = [
  { animation: "scan", rings: 3, duration: 8000 },
  { a: 4, b: 6, animation: "reveal", duration: 5000 },
  { a: 1, b: 3, animation: "phase", duration: 8000 },
];

/** Three steps on a rail. A light travels down the rail as the page scrolls and switches each step on. */
export function ConsultSteps({ steps }: { steps: { title: string; body: string }[] }) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    const items = Array.from(list.querySelectorAll<HTMLElement>("li"));
    const setProgress = (progress: number) => {
      list.style.setProperty("--progress", String(progress));
      const reached = progress * list.offsetHeight;
      items.forEach((item) => {
        item.dataset.on = String(reached >= item.offsetTop + 12);
      });
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      return;
    }
    setProgress(0);
    const state = { value: 0 };
    const tween = gsap.to(state, {
      value: 1,
      ease: "none",
      onUpdate: () => setProgress(state.value),
      scrollTrigger: { trigger: list, start: "top 78%", end: "bottom 62%", scrub: 0.8 },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <ol ref={ref} className="consult-steps">
      {steps.map((step, index) => (
        <li key={step.title}>
          <div className="consult-figure" aria-hidden="true">
            <Lissajous color="#d8583b" dither grid uniformDots size={56} {...FIGURES[index % FIGURES.length]} />
          </div>
          <div>
            <FadeChars as="h3" text={step.title} />
            <FadeChars as="p" variant="body" text={step.body} />
          </div>
        </li>
      ))}
    </ol>
  );
}

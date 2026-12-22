"use client";

import { useRef, type ReactNode } from "react";
import { gsap, isPast, MOTION, ScrollTrigger, useGSAP } from "./motion/gsap";

export function HomeMotion({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref);
      const mm = gsap.matchMedia();

      mm.add(
        { motion: MOTION, small: "(max-width: 899.98px)", tall: "(min-height: 700px)" },
        (context) => {
          const { motion, small, tall } = context.conditions as Record<string, boolean>;
          if (!motion) return;

          q<HTMLElement>('[data-reveal="title"]').forEach((title) => {
            if (isPast(title, 0.85)) return;
            gsap.from(title, {
              y: small ? 16 : 20,
              opacity: 0,
              duration: small ? 0.5 : 0.6,
              ease: "power3.out",
              scrollTrigger: { trigger: title, start: "top 85%", once: true },
            });
          });

          const list = q<HTMLElement>('[data-reveal="rules"]')[0];
          if (list && !isPast(list, 0.8)) {
            gsap.from(list.querySelectorAll("[data-rule]"), {
              scaleX: 0,
              transformOrigin: "left center",
              duration: small ? 0.5 : 0.65,
              stagger: 0.09,
              ease: "power3.out",
              scrollTrigger: { trigger: list, start: "top 80%", once: true },
            });
          }

          q<HTMLElement>('[data-reveal="photo"]').forEach((frame) => {
            if (isPast(frame, 0.8)) return;
            const timeline = gsap.timeline({
              defaults: { duration: small ? 0.6 : 0.75, ease: "power3.out" },
              scrollTrigger: { trigger: frame, start: "top 80%", once: true },
            });
            timeline.fromTo(
              frame,
              { clipPath: "inset(0% 0% 18% 0%)" },
              { clipPath: "inset(0% 0% 0% 0%)", clearProps: "clipPath" },
              0,
            );
            if (!small) timeline.from(frame.querySelector("img"), { scale: 1.08, clearProps: "transform" }, 0);
          });

          const invite = q<HTMLElement>('[data-reveal="invite"] img')[0];
          if (invite && !small && !isPast(invite, 0.8)) {
            gsap.from(invite, {
              scale: 1.06,
              duration: 0.75,
              ease: "power3.out",
              scrollTrigger: { trigger: invite, start: "top 80%", once: true },
            });
          }

          if (!small && tall) {
            const hero = q<HTMLElement>("[data-hero]")[0];
            if (hero) {
              const scrollTrigger = { trigger: hero, start: "top top", end: "bottom top", scrub: true };
              gsap.to(q('[data-depth="photo"]'), { yPercent: 6, ease: "none", scrollTrigger });
              gsap.to(q('[data-depth="card"]'), { y: -36, ease: "none", scrollTrigger: { ...scrollTrigger } });
            }
          }
        },
      );

      document.fonts.ready.then(() => ScrollTrigger.refresh());
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className} data-home="editorial">
      {children}
    </div>
  );
}

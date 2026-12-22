"use client";

import { useRef, type ReactNode } from "react";
import { FULL, gsap, isPast, SIMPLE, useGSAP } from "./motion/gsap";
import { offsetWithin } from "./motion/offsetWithin";

export function XLeadStory({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref);
      const one = <T extends Element = HTMLElement>(selector: string) => q<T>(selector)[0];
      const mm = gsap.matchMedia();

      mm.add(FULL, () => {
        const stage = one('[data-story="stage"]');
        const camera = one('[data-story="camera"]');
        const steps = one('[data-story="steps"]');
        const results = one('[data-cam="results"]');
        const drawer = one("[data-drawer]");
        const main = one("[data-main]");
        const rows = q<HTMLElement>("[data-row]");
        const selected = q<HTMLElement>("[data-row][data-selected]");
        const fields = q<HTMLElement>("[data-field]");
        const button = one("[data-button]");
        const lines = q<HTMLElement>("[data-step-line]");
        if (!stage || !camera || !steps || !results || !drawer || !main) return;

        // Centres the camera on a target while never showing beyond the interface edges.
        const focus = (selector: string, scale: number) => {
          const target = () => offsetWithin(one(selector), camera);
          return {
            x: () => {
              const t = target();
              return gsap.utils.clamp(stage.clientWidth * (1 - scale), 0, stage.clientWidth / 2 - scale * (t.x + t.w / 2));
            },
            y: () => {
              const t = target();
              return gsap.utils.clamp(stage.clientHeight * (1 - scale), 0, stage.clientHeight / 2 - scale * (t.y + t.h / 2));
            },
            scale,
          };
        };

        gsap.set(camera, { transformOrigin: "0 0", force3D: false });

        const timeline = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: {
            trigger: steps,
            start: "top 62%",
            end: "bottom 88%",
            scrub: 0.4,
            invalidateOnRefresh: true,
          },
        });

        lines.forEach((line, index) => {
          timeline.fromTo(line, { scaleX: 0 }, { scaleX: 1, duration: 33.3, ease: "none" }, index * 33.3);
        });

        timeline
          .fromTo(camera, { x: 0, y: 0, scale: 1 }, { ...focus('[data-cam="search"]', 1.28), duration: 18, immediateRender: false }, 5)
          .fromTo(results, { opacity: 1 }, { opacity: 0.4, duration: 8 }, 6);

        fields.forEach((field, index) => {
          timeline.fromTo(
            field,
            { boxShadow: "0 0 0 0 rgba(232,112,47,0)", borderColor: "#dcdee4" },
            { boxShadow: "0 0 0 0.2em rgba(232,112,47,0.22)", borderColor: "#e8702f", duration: 2.5 },
            13 + index * 3,
          );
        });

        timeline
          .fromTo(button, { scale: 1 }, { scale: 0.94, duration: 1.5, yoyo: true, repeat: 1 }, 25)
          .to(camera, { ...focus('[data-cam="results"]', 1.28), duration: 13 }, 35)
          .to(results, { opacity: 1, duration: 6 }, 36)
          .to(fields, { boxShadow: "0 0 0 0 rgba(232,112,47,0)", borderColor: "#dcdee4", duration: 4 }, 36);

        rows.forEach((row, index) => {
          timeline.fromTo(
            row.querySelectorAll("[data-contact], [data-channels] b"),
            { color: "#111827" },
            { color: "#c4521a", duration: 2.5, stagger: 0.3 },
            46 + index * 3.2,
          );
        });

        timeline.to(camera, { x: 0, y: 0, scale: 1, duration: 10 }, 66);

        selected.forEach((row, index) => {
          const tint = row.querySelector("[data-tint]");
          const box = row.querySelector("[data-check]")?.parentElement;
          const check = row.querySelector("[data-check]");
          const at = 73 + index * 2.2;
          timeline
            .fromTo(tint, { opacity: 0 }, { opacity: 1, duration: 2 }, at)
            .fromTo(box!, { backgroundColor: "#ffffff", borderColor: "#c9ccd4" }, { backgroundColor: "#e8702f", borderColor: "#e8702f", duration: 1.5 }, at)
            .fromTo(check, { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: 1.5 }, at + 0.5);
        });

        timeline
          .fromTo(drawer, { xPercent: 105, autoAlpha: 0 }, { xPercent: 0, autoAlpha: 1, duration: 12 }, 78)
          .fromTo(main, { "--push": 0 }, { "--push": 1, duration: 12 }, 78)
          .fromTo(q("[data-item]"), { opacity: 0, x: 24 }, { opacity: 1, x: 0, duration: 5, stagger: 2 }, 83)
          .to({}, { duration: 6 }, 94);
      });

      mm.add(SIMPLE, () => {
        const stage = one('[data-story="stage"]');
        const drawer = one("[data-drawer]");
        if (stage && !isPast(stage, 0.75)) {
          gsap.from(q("[data-row]"), {
            y: 14,
            opacity: 0,
            duration: 0.45,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: stage, start: "top 75%", once: true },
          });
        }
        if (drawer && !isPast(drawer, 0.85)) {
          gsap.from(drawer, {
            y: 20,
            opacity: 0,
            duration: 0.5,
            ease: "power3.out",
            scrollTrigger: { trigger: drawer, start: "top 85%", once: true },
          });
        }
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

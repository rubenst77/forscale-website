"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const BRAND = "#d8583b";

type FadeCharsProps = {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  introOnMount?: boolean;
  colorFlash?: boolean;
  variant?: "title" | "body";
};

function splitText(text: string, unrevealedOpacity: number, inlineBlock: boolean) {
  const words = text.split(/(\s+)/);
  return words.map((word, wordIndex) => {
    if (word.includes("\n")) {
      return (
        <span key={`s-${wordIndex}`}>
          {word.split("\n").map((part, index, parts) => (
            <span key={`${wordIndex}-${index}`}>
              {part}
              {index < parts.length - 1 ? <br /> : null}
            </span>
          ))}
        </span>
      );
    }
    if (/^\s+$/.test(word)) return <span key={`s-${wordIndex}`}>{word}</span>;
    return (
      <span key={`w-${wordIndex}`} className="inline-block whitespace-nowrap">
        {Array.from(word).map((ch, charIndex) => (
          <span
            key={`${wordIndex}-${charIndex}`}
            data-fade-char="true"
            style={{
              opacity: unrevealedOpacity,
              display: inlineBlock ? "inline-block" : "inline",
              color: "inherit",
            }}
          >
            {ch}
          </span>
        ))}
      </span>
    );
  });
}

export function FadeChars({
  text,
  as: Tag = "h2",
  className = "",
  introOnMount = false,
  colorFlash,
  variant = "title",
}: FadeCharsProps) {
  const ref = useRef<HTMLElement | null>(null);
  const flash = colorFlash ?? variant === "title";
  const body = variant === "body";

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const chars = Array.from(root.querySelectorAll<HTMLElement>("[data-fade-char]"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      chars.forEach((el) => {
        el.style.opacity = "1";
        el.style.color = "";
      });
      return;
    }

    const spread = body ? 0.35 : 0.325;
    const duration = body ? 0.3 : 0.175;
    const band = body ? 0.85 : 0.75;
    let timeline: gsap.core.Timeline | null = null;
    let playing = false;

    const build = () => {
      const order = [...chars].sort(() => Math.random() - 0.5);
      const each = spread / Math.max(order.length, 1);
      const settled = order.map((el) => getComputedStyle(el).color);
      const next = gsap.timeline({
        paused: true,
        onComplete: flash ? () => order.forEach((el) => { el.style.color = ""; }) : undefined,
        onReverseComplete: flash ? () => order.forEach((el) => { el.style.color = ""; }) : undefined,
      });
      if (flash) {
        next.fromTo(
          order,
          { opacity: 0, color: BRAND },
          { opacity: 1, color: BRAND, duration, ease: "power2.out", stagger: { each, from: "start" }, immediateRender: false },
          0,
        );
        next.to(order, { color: (index: number) => settled[index], duration: 0.001, stagger: { each, from: "start" } }, duration);
      } else {
        next.fromTo(
          order,
          { opacity: 0 },
          { opacity: 1, duration, ease: "power2.out", stagger: { each, from: "start" }, immediateRender: false },
          0,
        );
      }
      return next;
    };

    const play = () => {
      if (playing) return;
      playing = true;
      timeline?.kill();
      timeline = build();
      timeline.play(0);
    };
    const reverse = () => {
      if (!playing) return;
      playing = false;
      timeline?.reverse();
    };

    if (introOnMount) {
      let inner = 0;
      const outer = requestAnimationFrame(() => {
        inner = requestAnimationFrame(play);
      });
      return () => {
        cancelAnimationFrame(outer);
        cancelAnimationFrame(inner);
        timeline?.kill();
      };
    }

    let frame = 0;
    const check = () => {
      frame = 0;
      if (root.getBoundingClientRect().top <= window.innerHeight * band) play();
      else reverse();
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("pageshow", schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(document.documentElement);
    schedule();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("pageshow", schedule);
      timeline?.kill();
    };
  }, [body, flash, introOnMount, text]);

  return (
    <Tag ref={ref as never} className={className}>
      {splitText(text, 0, body)}
    </Tag>
  );
}

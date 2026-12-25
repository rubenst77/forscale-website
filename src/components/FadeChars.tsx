"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const BRAND = "#d8583b";

const FLASH_SPREAD = { title: 325, body: 350 };

type FadeCharsProps = {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  /** For the opening of a page: the letters appear with CSS alone, so nobody waits for the scripts. */
  introOnMount?: boolean;
  colorFlash?: boolean;
  variant?: "title" | "body";
};

/** Without a delay the letters wait for the scroll. With one, CSS brings them in. */
function splitText(text: string, inlineBlock: boolean, delay?: (index: number) => number) {
  let letter = 0;
  return text.split(/([ \t\n]+)/).map((word, wordIndex) => {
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
    if (/^[ \t]+$/.test(word)) return <span key={`s-${wordIndex}`}>{word}</span>;
    return (
      <span key={`w-${wordIndex}`} className="inline-block whitespace-nowrap">
        {Array.from(word).map((ch, charIndex) => {
          const index = letter++;
          return (
            <span
              key={`${wordIndex}-${charIndex}`}
              data-fade-char="true"
              style={{
                display: inlineBlock ? "inline-block" : "inline",
                ...(delay ? { animationDelay: `${delay(index)}ms` } : { opacity: 0, color: "inherit" }),
              }}
            >
              {ch}
            </span>
          );
        })}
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
    if (!root || introOnMount) return;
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
      const settled = getComputedStyle(root).color;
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
        next.to(order, { color: settled, duration: 0.001, stagger: { each, from: "start" } }, duration);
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

  const letters = text.length;
  // A fixed shuffle, so the server and the browser agree on the order.
  const delay = (index: number) => Math.round((((index * 7919 + 31) % letters) / letters) * FLASH_SPREAD[variant]);

  return (
    <Tag
      ref={ref as never}
      className={`${className}${introOnMount ? ` letters letters-${variant}${flash ? " letters-flash" : ""}` : ""}`}
    >
      {splitText(text, body, introOnMount ? delay : undefined)}
    </Tag>
  );
}

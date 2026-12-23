"use client";

import { useEffect, useRef } from "react";

type FadeCharsProps = {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  introOnMount?: boolean;
};

export function FadeChars({
  text,
  as: Tag = "h2",
  className = "",
  introOnMount = false,
}: FadeCharsProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const chars = Array.from(root.querySelectorAll<HTMLElement>("[data-fade-char]"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      chars.forEach((el) => {
        el.style.opacity = "1";
      });
      return;
    }

    const order = [...chars].sort(() => Math.random() - 0.5);
    const play = () => {
      order.forEach((el, index) => {
        window.setTimeout(() => {
          el.style.opacity = "1";
          el.style.color = "inherit";
        }, index * 18);
      });
    };

    if (introOnMount) {
      play();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          play();
          observer.disconnect();
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, [introOnMount, text]);

  const words = text.split(/(\s+)/);

  return (
    <Tag ref={ref as never} className={className}>
      {words.map((word, wordIndex) =>
        word.includes("\n") ? (
          <span key={`s-${wordIndex}`}>
            {word.split("\n").map((part, i, arr) => (
              <span key={`${wordIndex}-${i}`}>
                {part}
                {i < arr.length - 1 ? <br /> : null}
              </span>
            ))}
          </span>
        ) : /^\s+$/.test(word) ? (
          <span key={`s-${wordIndex}`}>{word}</span>
        ) : (
          <span key={`w-${wordIndex}`} className="inline-block whitespace-nowrap">
            {Array.from(word).map((ch, charIndex) => (
              <span
                key={`${wordIndex}-${charIndex}`}
                data-fade-char="true"
                style={{ opacity: 0, display: "inline", color: "inherit" }}
              >
                {ch}
              </span>
            ))}
          </span>
        ),
      )}
    </Tag>
  );
}

"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const COLORS = [
  "#8fa9de",
  "#5c7fc4",
  "#3e5a99",
  "#d9d3ce",
  "#fce6da",
  "#5c7fc4",
  "#ed7151",
  "#d8583b",
  "#f4a28b",
];

function hash(n: number) {
  const t = 43758.5453 * Math.sin(12.9898 * n + 78.233);
  return t - Math.floor(t);
}

function curve(t: number) {
  return [0.85 * Math.cos(t) - 2.3 * Math.cos(12 * t), 0.85 * Math.sin(t) - 2.3 * Math.sin(12 * t)] as const;
}

export function FooterCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const resize = () => {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wordmark = document.getElementById("footer-wordmark");
    let tween: gsap.core.Tween | null = null;
    if (wordmark && !reduce) {
      tween = gsap.fromTo(
        canvas,
        { y: 200 },
        {
          y: 0,
          ease: "none",
          scrollTrigger: { trigger: wordmark, start: "top bottom", end: "bottom bottom", scrub: true },
        },
      );
    }
    const signs = Array.from({ length: 64 }, (_, i) => (i % 2 === 0 ? 1 : -1));
    const speeds = Array.from({ length: 64 }, (_, i) => 0.5 + 1.2 * hash(7 * i + 3));
    const golden = Math.PI * (3 - Math.sqrt(5));
    let frame = 0;

    const draw = (now: number) => {
      const t = reduce ? 0 : now / 1000;
      const scale = (Math.min(width, height) / 7.425) * 1.85;
      const cx = width / 2;
      const cy = height + 3.15 * scale * 0.64;
      const rot = -Math.PI - 2 * t * Math.PI * 0.008;
      const cos = Math.cos(rot);
      const sin = Math.sin(rot);
      const project = (x: number, y: number) => [cx + (x * cos - y * sin) * scale, cy + (x * sin + y * cos) * scale] as const;

      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = "#2f3d68";
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      for (let i = 0; i <= 1440; i += 1) {
        const [x, y] = curve((i / 1440) * Math.PI * 2);
        const [px, py] = project(x, y);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();

      const radius = 0.02 * scale;
      const spin = 0.003 * t;
      for (let i = 0; i < 64; i += 1) {
        const [x, y] = curve(signs[i] * spin * speeds[i] + i * golden);
        const [px, py] = project(x, y);
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fillStyle = COLORS[i % COLORS.length];
        ctx.fill();
      }

      if (!reduce) frame = requestAnimationFrame(draw);
    };

    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      tween?.scrollTrigger?.kill();
      tween?.kill();
    };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
}

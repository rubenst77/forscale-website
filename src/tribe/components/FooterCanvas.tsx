"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { runWhileVisible } from "@/tribe/components/onVisible";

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
    let redraw = () => {};
    const resize = () => {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      redraw();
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
    // The curve only rotates, so it is built once and turned by the canvas transform.
    const orbit = new Path2D();
    for (let i = 0; i <= 1440; i += 1) {
      const [x, y] = curve((i / 1440) * Math.PI * 2);
      if (i === 0) orbit.moveTo(x, y);
      else orbit.lineTo(x, y);
    }
    orbit.closePath();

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
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      ctx.scale(scale, scale);
      ctx.lineWidth = 0.5 / scale;
      ctx.stroke(orbit);
      ctx.restore();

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

    };

    let stop = () => {};
    if (reduce) {
      redraw = () => draw(0);
      redraw();
    }
    else stop = runWhileVisible(canvas, draw);
    return () => {
      stop();
      observer.disconnect();
      tween?.scrollTrigger?.kill();
      tween?.kill();
    };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
}

"use client";

import { useEffect, useRef } from "react";

export function AboutCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    let width = 0;
    let height = 0;
    const resize = () => {
      width = parent.clientWidth;
      height = parent.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(parent);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const tubes = [
      { x: 0.62, w: 0.16, h: 0.72, y: 0.18 },
      { x: 0.78, w: 0.14, h: 0.58, y: 0.34 },
      { x: 0.5, w: 0.12, h: 0.42, y: 0.48 },
    ];

    const draw = (now: number) => {
      const t = reduce ? 0 : now / 1000;
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = "rgba(169,161,151,0.28)";
      ctx.lineWidth = 0.7;
      for (let i = 0; i < 18; i += 1) {
        ctx.beginPath();
        const y = ((i / 18) * height + t * 12) % (height + 40);
        ctx.moveTo(width * 0.42, y);
        ctx.bezierCurveTo(width * 0.55, y - 40, width * 0.7, y + 50, width * 0.92, y - 10);
        ctx.stroke();
      }

      tubes.forEach((tube, index) => {
        const x = tube.x * width;
        const y = tube.y * height;
        const w = tube.w * width;
        const h = tube.h * height;
        ctx.fillStyle = "rgba(235,235,226,0.72)";
        ctx.beginPath();
        ctx.roundRect(x, y, w, h, w / 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(101,217,238,0.55)";
        ctx.lineWidth = 1.2;
        ctx.stroke();
        const py = y + ((t * 40 + index * 80) % h);
        ctx.fillStyle = "#65D9EE";
        ctx.beginPath();
        ctx.arc(x + w / 2, py, 3.2, 0, Math.PI * 2);
        ctx.fill();
      });

      if (!reduce) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return <canvas ref={ref} className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block" aria-hidden="true" />;
}

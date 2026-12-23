"use client";

import { useEffect, useRef } from "react";

export function Lissajous({ color = "currentColor" }: { color?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const size = 88;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    let frame = 0;
    let start = 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const draw = (t: number) => {
      if (!start) start = t;
      const phase = reduce ? 0.4 : ((t - start) / 6000) % 1;
      ctx.clearRect(0, 0, size, size);
      ctx.fillStyle = color;
      const samples = 180;
      for (let i = 0; i < samples; i += 1) {
        const u = (i / samples) * Math.PI * 2;
        const x = 44 + Math.sin(3 * u + phase * Math.PI * 2) * 28;
        const y = 44 + Math.sin(2 * u) * 28;
        ctx.globalAlpha = 0.25 + (i % 7) * 0.08;
        ctx.beginPath();
        ctx.arc(x, y, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [color]);

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label="Lissajous figure"
      width={88}
      height={88}
      style={{ width: 88, height: 88 }}
    />
  );
}

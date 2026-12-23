"use client";

import { useEffect, useRef } from "react";

type LissajousProps = {
  color?: string;
  size?: number;
  a?: number;
  b?: number;
  className?: string;
};

export function Lissajous({
  color = "currentColor",
  size = 88,
  a = 3,
  b = 2,
  className = "",
}: LissajousProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(size * dpr);
    canvas.height = Math.round(size * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gap = 7;
    const dot = 2.15;
    let frame = 0;
    let start = 0;

    const draw = (now: number) => {
      if (!start) start = now;
      const phase = reduce ? 0.35 : ((now - start) / 6000) % 1;
      ctx.clearRect(0, 0, size, size);
      ctx.fillStyle = color;

      ctx.globalAlpha = 0.15;
      for (let x = gap / 2; x < size; x += gap) {
        for (let y = gap / 2; y < size; y += gap) {
          ctx.beginPath();
          ctx.arc(x, y, 1.05, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const occupied = new Map<string, { x: number; y: number; d: number }>();
      const samples = 420;
      const amp = size * 0.38;
      for (let i = 0; i < samples; i += 1) {
        const u = (i / samples) * Math.PI * 2;
        const px = size / 2 + Math.sin(a * u + phase * Math.PI * 2) * amp;
        const py = size / 2 + Math.sin(b * u) * amp;
        const gx = Math.round((px - gap / 2) / gap);
        const gy = Math.round((py - gap / 2) / gap);
        const sx = gap / 2 + gx * gap;
        const sy = gap / 2 + gy * gap;
        const dist = Math.hypot(px - sx, py - sy);
        const key = `${gx}:${gy}`;
        const prev = occupied.get(key);
        if (!prev || dist < prev.d) occupied.set(key, { x: sx, y: sy, d: dist });
      }

      ctx.globalAlpha = 1;
      occupied.forEach((cell) => {
        ctx.beginPath();
        ctx.arc(cell.x, cell.y, dot, 0, Math.PI * 2);
        ctx.fill();
      });

      frame = requestAnimationFrame(draw);
    };

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [a, b, color, size]);

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label="Lissajous figure"
      width={size}
      height={size}
      className={className}
      style={{ width: size, height: size }}
    />
  );
}

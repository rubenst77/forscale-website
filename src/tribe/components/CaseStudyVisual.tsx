"use client";

import { useEffect, useRef } from "react";

const NODES = [
  { x: 0.62, y: 0.28, c: "#F4C29D" },
  { x: 0.78, y: 0.34, c: "#65D9EE" },
  { x: 0.7, y: 0.48, c: "#EBEBE2" },
  { x: 0.84, y: 0.52, c: "#0A99C3" },
  { x: 0.58, y: 0.58, c: "#C7BDB2" },
  { x: 0.74, y: 0.66, c: "#FF7C0F" },
  { x: 0.88, y: 0.7, c: "#AD5913" },
  { x: 0.64, y: 0.76, c: "#EBEBE2" },
];

export function CaseStudyVisual() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const panels = Array.from(document.querySelectorAll<HTMLElement>(".bg-background-secondary"));
    const panel = panels.sort((a, b) => b.clientWidth * b.clientHeight - a.clientWidth * a.clientHeight)[0] ?? null;
    const host = panel ?? canvas.parentElement;
    if (!host) return;
    if (panel) {
      panel.style.position = "relative";
      panel.style.width = "100%";
      panel.style.minHeight = "560px";
      panel.style.background = "transparent";
      panel.appendChild(canvas);
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = host.clientWidth;
      const height = host.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(host);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const draw = (now: number) => {
      const t = reduce ? 0 : now / 1000;
      const width = host.clientWidth;
      const height = host.clientHeight;
      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.5;
      const cy = height * 0.5;
      const radius = Math.min(width, height) * 0.38;
      ctx.strokeStyle = "rgba(138,130,118,0.45)";
      ctx.lineWidth = 0.8;
      for (let i = 0; i < 7; i += 1) {
        ctx.beginPath();
        ctx.ellipse(cx, cy, radius * (0.45 + i * 0.09), radius * (0.28 + i * 0.07), t * 0.08 + i * 0.4, 0, Math.PI * 2);
        ctx.stroke();
      }
      NODES.forEach((node, i) => {
        const x = node.x * width + Math.sin(t * 0.6 + i) * 4;
        const y = node.y * height + Math.cos(t * 0.5 + i) * 4;
        ctx.fillStyle = node.c;
        ctx.fillRect(x - 7, y - 7, 14, 14);
      });
      if (!reduce) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return <canvas ref={ref} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />;
}

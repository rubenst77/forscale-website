"use client";

import { useEffect, useRef } from "react";

type Scene = {
  tilt: number;
  rotation: number;
  numRails: number;
  meridians: number;
  meridianDraw: number;
  speed: number;
  circleSize: number;
  xOffset: number;
  showConnections: boolean;
  showCrown: boolean;
};

const SCENES: Scene[] = [
  { tilt: 62, rotation: 18, numRails: 8, meridians: 8, meridianDraw: 100, speed: 15, circleSize: 78, xOffset: 0, showConnections: false, showCrown: false },
  { tilt: 0, rotation: 90, numRails: 2, meridians: 8, meridianDraw: 100, speed: 24, circleSize: 40, xOffset: 0, showConnections: true, showCrown: false },
  { tilt: 0, rotation: 0, numRails: 20, meridians: 0, meridianDraw: 100, speed: 6, circleSize: 60, xOffset: 0.3, showConnections: true, showCrown: true },
  { tilt: 0, rotation: 0, numRails: 6, meridians: 0, meridianDraw: 100, speed: 6, circleSize: 50, xOffset: -0.25, showConnections: false, showCrown: false },
  { tilt: 0, rotation: 0, numRails: 10, meridians: 0, meridianDraw: 100, speed: 10, circleSize: 40, xOffset: 0, showConnections: true, showCrown: true },
];

const DOT_COLORS = ["#65D9EE", "#FF7C0F", "#FEDE59", "#AD5913"];

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function sceneAt(progress: number): Scene {
  const clamped = Math.max(0, Math.min(0.999, progress));
  const scaled = clamped * (SCENES.length - 1);
  const i = Math.floor(scaled);
  const t = scaled - i;
  const a = SCENES[i];
  const b = SCENES[Math.min(SCENES.length - 1, i + 1)];
  return {
    tilt: lerp(a.tilt, b.tilt, t),
    rotation: lerp(a.rotation, b.rotation, t),
    numRails: Math.round(lerp(a.numRails, b.numRails, t)),
    meridians: Math.round(lerp(a.meridians, b.meridians, t)),
    meridianDraw: lerp(a.meridianDraw, b.meridianDraw, t),
    speed: lerp(a.speed, b.speed, t),
    circleSize: lerp(a.circleSize, b.circleSize, t),
    xOffset: lerp(a.xOffset, b.xOffset, t),
    showConnections: t < 0.5 ? a.showConnections : b.showConnections,
    showCrown: t < 0.5 ? a.showCrown : b.showCrown,
  };
}

function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number) {
  const words = text.split(" ");
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (ctx.measureText(next).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines;
}

type OrbitalCanvasProps = {
  heading?: string;
  caption?: string;
  scrollHeading?: string;
};

export function OrbitalCanvas({
  heading = "AI that ships, scales, and compounds.",
  caption = "TRIBE MAKES AI WORK IN THE ENTERPRISE.",
  scrollHeading = "We embed. We build. We don't stop until it's in production.",
}: OrbitalCanvasProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };
    resize();
    window.addEventListener("resize", resize);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let start = performance.now();

    const draw = (now: number) => {
      const t = (now - start) / 1000;
      const scroll = window.scrollY;
      const vh = window.innerHeight;
      const progress = Math.min(1, scroll / (vh * 2.4));
      const scene = sceneAt(progress);
      const intro = reduce ? 1 : Math.min(1, t / 1.4);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const cx = width * (0.5 + scene.xOffset * 0.35);
      const cy = height * 0.48;
      const radius = Math.min(width, height) * (scene.circleSize / 140);

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate((scene.rotation * Math.PI) / 180);
      ctx.transform(1, 0, 0, Math.cos((scene.tilt * Math.PI) / 180) || 0.12, 0, 0);

      ctx.strokeStyle = "rgba(6,20,27,0.28)";
      ctx.lineWidth = 1.15;
      const rails = Math.max(2, scene.numRails);
      for (let i = 0; i < rails; i += 1) {
        const r = radius * (0.42 + (i / rails) * 0.7);
        ctx.beginPath();
        ctx.ellipse(0, 0, r, r * 0.98, (i / rails) * Math.PI, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (scene.meridians > 0) {
        ctx.setLineDash([1.5, 5]);
        for (let i = 0; i < scene.meridians; i += 1) {
          const a = (i / scene.meridians) * Math.PI * 2;
          ctx.beginPath();
          ctx.ellipse(0, 0, radius * 1.05, radius * 0.38, a, 0, (Math.PI * 2 * scene.meridianDraw) / 100);
          ctx.stroke();
        }
        ctx.setLineDash([]);
      }

      if (scene.showCrown) {
        for (let i = 0; i < 48; i += 1) {
          const a = (i / 48) * Math.PI * 2;
          const x = Math.cos(a) * radius * 1.12;
          const y = Math.sin(a) * radius * 1.12;
          ctx.strokeStyle = "rgba(6,20,27,0.16)";
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x * 1.08, y * 1.08);
          ctx.stroke();
        }
      }

      const spin = reduce ? 0 : t * (scene.speed / 40);
      for (let i = 0; i < 4; i += 1) {
        const a = spin + (i * Math.PI) / 2;
        const orbit = radius * (0.55 + (i % 2) * 0.28);
        const x = Math.cos(a) * orbit;
        const y = Math.sin(a) * orbit * 0.92;
        const color = DOT_COLORS[i];
        const grd = ctx.createRadialGradient(x, y, 2, x, y, 46);
        grd.addColorStop(0, color);
        grd.addColorStop(1, "rgba(255,255,255,0)");
        ctx.globalCompositeOperation = "hard-light";
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.arc(x, y, 46, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalCompositeOperation = "source-over";
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      const headingSize = width < 768 ? 34 : 56;
      ctx.font = `300 ${headingSize}px TribeSerif, serif`;
      ctx.fillStyle = "#06141B";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const model = document.getElementById("model");
      const modelTop = model?.getBoundingClientRect().top ?? Infinity;
      const showCanvasText = modelTop > height * 0.72;
      const activeHeading = progress < 0.28 ? heading : scrollHeading;
      const lines = wrapLines(ctx, activeHeading, Math.min(width * 0.86, 920));
      const lineH = headingSize * 1.15;
      const blockH = lines.length * lineH;
      const baseY = progress < 0.28 ? height * 0.5 : height * 0.48;
      if (showCanvasText) lines.forEach((line, li) => {
        const chars = Array.from(line);
        const total = ctx.measureText(line).width;
        let x = width / 2 - total / 2;
        chars.forEach((ch, ci) => {
          const appear = intro * chars.length * lines.length;
          const idx = li * chars.length + ci;
          const local = Math.max(0, Math.min(1, appear - idx * 0.35));
          ctx.globalAlpha = local;
          ctx.fillStyle = local < 1 ? "#65D9EE" : "#06141B";
          ctx.fillText(ch, x + ctx.measureText(ch).width / 2, baseY - blockH / 2 + li * lineH);
          x += ctx.measureText(ch).width;
        });
      });
      ctx.globalAlpha = 1;

      if (progress < 0.22 && showCanvasText) {
        ctx.font = `400 12px TribeCaption, sans-serif`;
        ctx.fillStyle = "#06141B";
        ctx.globalAlpha = intro;
        ctx.fillText(caption, width / 2, height - 118);
        ctx.globalAlpha = 1;
      }

      frame = requestAnimationFrame(draw);
    };

    document.fonts.ready.then(() => {
      frame = requestAnimationFrame(draw);
    });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [caption, heading, scrollHeading]);

  return (
    <canvas
      ref={ref}
      className="pointer-events-none fixed inset-0 z-0 h-screen w-screen"
      aria-hidden="true"
    />
  );
}

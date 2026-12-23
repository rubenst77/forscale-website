"use client";

import { useEffect, useRef } from "react";

type Scene = {
  tilt: number;
  rotation: number;
  pan: number;
  numRails: number;
  meridians: number;
  meridianDraw: number;
  meridianSpread: number;
  speed: number;
  circleSize: number;
  xOffset: number;
  yOffset: number;
  dotSize: number;
  trailSize: number;
  showOuter: number;
  showInner: number;
  showRails: number;
  showConnections: number;
  showCrown: number;
  crownDensity: number;
};

const INTRO: Scene = {
  tilt: 0,
  rotation: 0,
  pan: 0,
  numRails: 2,
  meridians: 8,
  meridianDraw: 0,
  meridianSpread: 360,
  speed: 100,
  circleSize: 60,
  xOffset: 0,
  yOffset: 0,
  dotSize: 24,
  trailSize: 20,
  showOuter: 1,
  showInner: 1,
  showRails: 1,
  showConnections: 0,
  showCrown: 0,
  crownDensity: 160,
};

const SCENES: Scene[] = [
  {
    tilt: 68,
    rotation: 0,
    pan: 0,
    numRails: 2,
    meridians: 8,
    meridianDraw: 100,
    meridianSpread: 360,
    speed: 15,
    circleSize: 60,
    xOffset: 0,
    yOffset: 0,
    dotSize: 24,
    trailSize: 20,
    showOuter: 1,
    showInner: 1,
    showRails: 1,
    showConnections: 0,
    showCrown: 0,
    crownDensity: 160,
  },
  {
    tilt: 0,
    rotation: 90,
    pan: 0,
    numRails: 2,
    meridians: 8,
    meridianDraw: 100,
    meridianSpread: 0,
    speed: 24,
    circleSize: 40,
    xOffset: 0,
    yOffset: 0,
    dotSize: 20,
    trailSize: 0,
    showOuter: 1,
    showInner: 1,
    showRails: 1,
    showConnections: 1,
    showCrown: 0,
    crownDensity: 20,
  },
  {
    tilt: 0,
    rotation: 0,
    pan: 0,
    numRails: 20,
    meridians: 0,
    meridianDraw: 100,
    meridianSpread: 0,
    speed: 6,
    circleSize: 60,
    xOffset: 0.3,
    yOffset: 0,
    dotSize: 20,
    trailSize: 0,
    showOuter: 1,
    showInner: 0,
    showRails: 1,
    showConnections: 1,
    showCrown: 1,
    crownDensity: 20,
  },
  {
    tilt: 0,
    rotation: 0,
    pan: 0,
    numRails: 6,
    meridians: 0,
    meridianDraw: 100,
    meridianSpread: 0,
    speed: 6,
    circleSize: 50,
    xOffset: -0.25,
    yOffset: 0,
    dotSize: 20,
    trailSize: 0,
    showOuter: 1,
    showInner: 1,
    showRails: 1,
    showConnections: 0,
    showCrown: 0,
    crownDensity: 20,
  },
  {
    tilt: 0,
    rotation: 0,
    pan: 0,
    numRails: 0,
    meridians: 0,
    meridianDraw: 0,
    meridianSpread: 0,
    speed: 0,
    circleSize: 0,
    xOffset: 0,
    yOffset: 0,
    dotSize: 0,
    trailSize: 0,
    showOuter: 0,
    showInner: 0,
    showRails: 0,
    showConnections: 0,
    showCrown: 0,
    crownDensity: 20,
  },
];

const DOT_COLORS = ["#65D9EE", "#FF7C0F", "#FEDE59", "#AD5913"];
const INTRO_COLORS = ["#0A99C3", "#FEDE59", "#65D9EE", "#AD5913"];
const OVERLAY_COLORS = ["#3B89A8", "#A77D5E"];

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function clamp(n: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, n));
}

function easeOut(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function mixScene(a: Scene, b: Scene, t: number): Scene {
  return {
    tilt: lerp(a.tilt, b.tilt, t),
    rotation: lerp(a.rotation, b.rotation, t),
    pan: lerp(a.pan, b.pan, t),
    numRails: lerp(a.numRails, b.numRails, t),
    meridians: lerp(a.meridians, b.meridians, t),
    meridianDraw: lerp(a.meridianDraw, b.meridianDraw, t),
    meridianSpread: lerp(a.meridianSpread, b.meridianSpread, t),
    speed: lerp(a.speed, b.speed, t),
    circleSize: lerp(a.circleSize, b.circleSize, t),
    xOffset: lerp(a.xOffset, b.xOffset, t),
    yOffset: lerp(a.yOffset, b.yOffset, t),
    dotSize: lerp(a.dotSize, b.dotSize, t),
    trailSize: lerp(a.trailSize, b.trailSize, t),
    showOuter: lerp(a.showOuter, b.showOuter, t),
    showInner: lerp(a.showInner, b.showInner, t),
    showRails: lerp(a.showRails, b.showRails, t),
    showConnections: lerp(a.showConnections, b.showConnections, t),
    showCrown: lerp(a.showCrown, b.showCrown, t),
    crownDensity: lerp(a.crownDensity, b.crownDensity, t),
  };
}

function sectionProgress(id: string, start: number, end: number) {
  const el = document.getElementById(id);
  if (!el) return 0;
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight;
  const from = vh * start;
  const to = vh * end;
  return clamp((from - rect.top) / Math.max(1, from - to));
}

function sceneFromScroll(): Scene {
  const articles = sectionProgress("articles", 0.6, 0.2);
  if (articles > 0) return mixScene(SCENES[3], SCENES[4], articles);
  const partners = sectionProgress("partners", 0.7, 0.4);
  if (partners > 0) return mixScene(SCENES[2], SCENES[3], partners);
  const model = sectionProgress("model", 0.75, 0.5);
  if (model > 0) return mixScene(SCENES[1], SCENES[2], model);
  const work = sectionProgress("what-we-do", 0.7, 0.4);
  if (work > 0) return mixScene(SCENES[0], SCENES[1], work);
  return SCENES[0];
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

type Glyph = { ch: string; x: number; y: number; order: number };

function layoutText(
  ctx: CanvasRenderingContext2D,
  text: string,
  width: number,
  height: number,
  font: string,
  maxWidth: number,
  lineHeight: number,
  anchor: "center" | "bottom",
  bottom = 108,
) {
  ctx.font = font;
  const lines = wrapLines(ctx, text, maxWidth);
  const glyphs: Glyph[] = [];
  const block = lines.length * lineHeight;
  const top = anchor === "center" ? height / 2 - block / 2 : height - bottom - block;
  lines.forEach((line, li) => {
    const chars = Array.from(line);
    const total = ctx.measureText(line).width;
    let x = width / 2 - total / 2;
    chars.forEach((ch) => {
      const w = ctx.measureText(ch).width;
      if (ch !== " ") glyphs.push({ ch, x: x + w / 2, y: top + li * lineHeight + lineHeight * 0.78, order: 0 });
      x += w;
    });
  });
  const order = glyphs.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  order.forEach((glyphIndex, rank) => {
    glyphs[glyphIndex].order = rank;
  });
  return glyphs;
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
    let start = 0;
    let phase = 0;
    let last = 0;
    let mouseTilt = 68;
    let mousePan = 0;
    const trails: { x: number; y: number }[][] = [];
    const overlayTrails: { x: number; y: number }[][] = [];
    let headingGlyphs: Glyph[] = [];
    let captionGlyphs: Glyph[] = [];
    let scrollGlyphs: Glyph[] = [];
    let textKey = "";

    const onMove = (event: MouseEvent) => {
      if (window.scrollY > 0) return;
      const nx = (event.clientX - width / 2) / (width / 2);
      const ny = (event.clientY - height / 2) / (height / 2);
      mouseTilt = 68 + ny * 5;
      mousePan = nx * 6;
    };
    window.addEventListener("mousemove", onMove);

    const project = (
      x: number,
      y: number,
      z: number,
      cx: number,
      cy: number,
      tilt: number,
      pan: number,
    ) => {
      const cosT = Math.cos(tilt);
      const sinT = Math.sin(tilt);
      const cosP = Math.cos(pan);
      const sinP = Math.sin(pan);
      const y1 = y * cosT - z * sinT;
      const z1 = y * sinT + z * cosT;
      const x2 = x * cosP + z1 * sinP;
      const z2 = -x * sinP + z1 * cosP;
      const depth = 1.5 * Math.min(width, height);
      const scale = depth / Math.max(1, depth - z2);
      return [cx + x2 * scale, cy + y1 * scale] as const;
    };

    const drawRing = (
      cx: number,
      cy: number,
      radius: number,
      tilt: number,
      pan: number,
      rotation: number,
      drawAmt: number,
      dashed: boolean,
    ) => {
      const steps = 120;
      const count = Math.max(2, Math.round(steps * drawAmt));
      ctx.beginPath();
      for (let i = 0; i <= count; i += 1) {
        const a = rotation + (i / steps) * Math.PI * 2;
        const [px, py] = project(Math.cos(a) * radius, Math.sin(a) * radius, 0, cx, cy, tilt, pan);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      if (dashed) {
        ctx.setLineDash([2, 4]);
        ctx.lineCap = "round";
      } else {
        ctx.setLineDash([]);
        ctx.lineCap = "butt";
      }
      ctx.stroke();
      ctx.setLineDash([]);
    };

    const draw = (now: number) => {
      if (!start) start = now;
      const t = (now - start) / 1000;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
      last = now;
      const intro = reduce ? 1 : clamp(t / 2.4);
      const introEase = easeOut(intro);
      const scrolled = sceneFromScroll();
      const base = mixScene(INTRO, SCENES[0], introEase);
      const scene = window.scrollY > 8 ? mixScene(base, scrolled, 1) : base;
      if (window.scrollY === 0 && intro >= 1) {
        scene.tilt = lerp(scene.tilt, mouseTilt, 0.04);
        scene.pan = lerp(scene.pan, mousePan, 0.04);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const articles = document.getElementById("articles");
      const articlesTop = articles?.getBoundingClientRect().top ?? Infinity;
      const fade = clamp((articlesTop - height * 0.12) / (height * 0.5));
      if (fade <= 0.01) {
        frame = requestAnimationFrame(draw);
        return;
      }

      const radius = Math.min(width, height) * (scene.circleSize / 100);
      const cx = width * (0.5 + scene.xOffset * 0.28);
      const cy = height * 0.5 - scene.yOffset * 0.01 * height;
      const tilt = (scene.tilt * Math.PI) / 180;
      const pan = (scene.pan * Math.PI) / 180;
      const rotation = (scene.rotation * Math.PI) / 180;
      phase += (scene.speed / 50) * dt;

      ctx.strokeStyle = "rgba(138,130,118,0.55)";
      ctx.lineWidth = 1;
      ctx.globalAlpha = fade;

      if (scene.showOuter > 0.02) {
        ctx.globalAlpha = fade * scene.showOuter;
        drawRing(cx, cy, radius, tilt, pan, rotation, 1, scene.meridianDraw < 99);
      }
      if (scene.showInner > 0.02) {
        ctx.globalAlpha = fade * scene.showInner;
        drawRing(cx, cy, radius * 0.5, tilt, pan, rotation, 1, false);
      }

      const rails = Math.max(0, Math.round(scene.numRails));
      if (scene.showRails > 0.02 && rails > 0) {
        for (let i = 0; i < rails; i += 1) {
          const a = rotation + (i / rails) * Math.PI * 2;
          const ox = scene.xOffset !== 0 ? Math.cos(a) * radius * 0.18 : 0;
          const oy = scene.xOffset !== 0 ? Math.sin(a) * radius * 0.12 : 0;
          ctx.globalAlpha = fade * scene.showRails * 0.5;
          ctx.lineWidth = 0.8;
          drawRing(cx + ox, cy + oy, radius * (0.92 + (i % 3) * 0.04), tilt, pan, a, 1, true);
        }
      }

      const meridians = Math.round(scene.meridians);
      if (meridians > 0 && scene.meridianDraw > 1) {
        ctx.strokeStyle = "rgba(138,130,118,0.42)";
        ctx.lineWidth = 0.9;
        for (let i = 0; i < meridians; i += 1) {
          const spread = (Math.max(scene.meridianSpread, 180) * Math.PI) / 180;
          const a = rotation + (i / meridians) * spread;
          ctx.globalAlpha = fade * 0.85;
          const steps = 100;
          const count = Math.max(2, Math.round(steps * (scene.meridianDraw / 100)));
          ctx.beginPath();
          ctx.setLineDash([1.5, 5]);
          for (let s = 0; s <= count; s += 1) {
            const u = (s / steps) * Math.PI * 2;
            const x = Math.cos(u) * radius * 1.05;
            const y = Math.sin(u) * radius * 0.95;
            const xr = x * Math.cos(a) - y * Math.sin(a) * 0.15;
            const yr = x * Math.sin(a) * 0.35 + y * Math.cos(a);
            const [px, py] = project(xr, yr, 0, cx, cy, tilt * 0.35, pan);
            if (s === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();
          ctx.setLineDash([]);
        }
      }

      if (scene.showCrown > 0.02) {
        const ticks = Math.max(24, Math.round(scene.crownDensity * 4));
        ctx.strokeStyle = "rgba(169,161,151,0.7)";
        ctx.lineWidth = 0.6;
        for (let i = 0; i < ticks; i += 1) {
          const a = rotation + (i / ticks) * Math.PI * 2;
          const [x1, y1] = project(Math.cos(a) * radius, Math.sin(a) * radius, 0, cx, cy, tilt, pan);
          const [x2, y2] = project(Math.cos(a) * radius * 1.1, Math.sin(a) * radius * 1.1, 0, cx, cy, tilt, pan);
          ctx.globalAlpha = fade * scene.showCrown;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }
      }

      if (scene.showConnections > 0.02) {
        ctx.strokeStyle = "rgba(169,161,151,0.45)";
        ctx.lineWidth = 0.5;
        ctx.globalAlpha = fade * scene.showConnections;
        for (let i = 0; i < 4; i += 1) {
          const a = phase + (i * Math.PI) / 2;
          const [x1, y1] = project(Math.cos(a) * radius * 0.5, Math.sin(a) * radius * 0.5, 0, cx, cy, tilt, pan);
          const [x2, y2] = project(Math.cos(a) * radius, Math.sin(a) * radius, 0, cx, cy, tilt, pan);
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }
      }

      const dots: { x: number; y: number }[] = [];
      const colorFade = clamp(window.scrollY / (height * 0.6));
      for (let i = 0; i < 4; i += 1) {
        const a = phase + (i * Math.PI) / 2;
        const [x, y] = project(Math.cos(a) * radius, Math.sin(a) * radius, 0, cx, cy, tilt, pan);
        dots.push({ x, y });
      }

      const trailLen = Math.round(scene.trailSize);
      if (trailLen > 0) {
        trails.push(dots.map((d) => ({ ...d })));
        if (trails.length > trailLen) trails.shift();
        ctx.globalCompositeOperation = "multiply";
        trails.forEach((snapshot, index) => {
          const alpha = 0.9 * Math.pow(1 - (trails.length - 1 - index) / trails.length, 2);
          snapshot.forEach((dot, i) => {
            ctx.globalAlpha = fade * alpha;
            ctx.fillStyle = colorFade < 1 ? INTRO_COLORS[i] : DOT_COLORS[i];
            ctx.beginPath();
            ctx.arc(dot.x, dot.y, scene.dotSize / 2, 0, Math.PI * 2);
            ctx.fill();
          });
        });
      }

      ctx.globalCompositeOperation = "multiply";
      dots.forEach((dot, i) => {
        ctx.globalAlpha = fade;
        ctx.fillStyle = colorFade < 1 ? INTRO_COLORS[i] : DOT_COLORS[i];
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, Math.max(0, scene.dotSize / 2), 0, Math.PI * 2);
        ctx.fill();
      });

      const overlayFade = clamp(1 - window.scrollY / (height * 0.6));
      if (overlayFade > 0.01 && dots.length >= 2) {
        const overlay = dots.slice(0, 2);
        overlayTrails.push(overlay.map((d) => ({ ...d })));
        if (overlayTrails.length > 100) overlayTrails.shift();
        ctx.globalCompositeOperation = "hard-light";
        overlayTrails.forEach((snapshot, index) => {
          const alpha = 0.9 * Math.pow(1 - (overlayTrails.length - 1 - index) / overlayTrails.length, 2) * overlayFade;
          snapshot.forEach((dot, i) => {
            ctx.globalAlpha = alpha;
            ctx.fillStyle = OVERLAY_COLORS[i];
            ctx.beginPath();
            ctx.arc(dot.x, dot.y, (scene.dotSize / 2) * 2.7, 0, Math.PI * 2);
            ctx.fill();
          });
        });
        overlay.forEach((dot, i) => {
          ctx.globalAlpha = overlayFade;
          ctx.fillStyle = OVERLAY_COLORS[i];
          ctx.beginPath();
          ctx.arc(dot.x, dot.y, (scene.dotSize / 2) * 2.7, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;

      const hideText = articlesTop < height * 0.72;
      const work = document.getElementById("what-we-do");
      const workProgress = work
        ? clamp((window.innerHeight * 0.7 - work.getBoundingClientRect().top) / (window.innerHeight * 0.9))
        : 0;
      const showScrollCopy = workProgress > 0.08 && workProgress < 0.92;
      const headingSize = width < 768 ? 36 : 60;
      const captionSize = width < 768 ? 12 : 14;
      const key = `${width}x${height}|${heading}|${caption}|${scrollHeading}`;
      if (key !== textKey) {
        headingGlyphs = layoutText(
          ctx,
          heading,
          width,
          height,
          `400 ${headingSize}px TribeSerif, serif`,
          Math.min(width * (width < 768 ? 0.9 : 0.78), 980),
          width < 768 ? 40 : 60,
          "center",
        );
        captionGlyphs = layoutText(
          ctx,
          caption,
          width,
          height,
          `400 ${captionSize}px TribeCaption, sans-serif`,
          Math.min(width * 0.75, 720),
          width < 768 ? 16 : 20,
          "bottom",
          width < 768 ? 150 : 118,
        );
        scrollGlyphs = layoutText(
          ctx,
          scrollHeading,
          width,
          height,
          `400 ${headingSize}px TribeSerif, serif`,
          Math.min(width * 0.62, 820),
          width < 768 ? 40 : 60,
          "center",
        );
        textKey = key;
      }

      const paint = (glyphs: Glyph[], font: string, appear: number, fadeOut: number) => {
        ctx.font = font;
        ctx.textAlign = "center";
        ctx.textBaseline = "alphabetic";
        glyphs.forEach((glyph) => {
          const local = clamp((appear - glyph.order * 0.018) / 0.16);
          const opacity = local * (1 - fadeOut);
          if (opacity <= 0.01) return;
          ctx.globalAlpha = opacity;
          ctx.fillStyle = local < 1 ? "#65D9EE" : "#06141B";
          ctx.fillText(glyph.ch, glyph.x, glyph.y);
        });
        ctx.globalAlpha = 1;
      };

      if (!hideText) {
        if (!showScrollCopy) {
          paint(headingGlyphs, `400 ${headingSize}px TribeSerif, serif`, reduce ? 99 : t, workProgress);
          paint(captionGlyphs, `400 ${captionSize}px TribeCaption, sans-serif`, reduce ? 99 : Math.max(0, t - 0.35), workProgress);
        } else {
          paint(scrollGlyphs, `400 ${headingSize}px TribeSerif, serif`, reduce ? 99 : 0.4 + workProgress, 1 - Math.min(1, (0.92 - workProgress) / 0.12));
        }
      }

      frame = requestAnimationFrame(draw);
    };

    document.fonts.ready.then(() => {
      frame = requestAnimationFrame(draw);
    });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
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

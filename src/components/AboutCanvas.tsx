"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Dictionary } from "@/content/locales";
import { writeFadeMarkup } from "@/components/fadeDom";

gsap.registerPlugin(ScrollTrigger);

const PATHS = [
  "M27.02 38.46H88.16Q89.84 38.46 89.84 40.14V99.05Q89.84 100.54 88.35 100.54H79.12V50.21Q79.12 48.90 77.82 48.90H27.02Q25.34 48.90 25.34 47.22V40.14Q25.34 38.46 27.02 38.46Z",
  "M26.83 52.91H73.62Q75.11 52.91 75.11 54.40V100.54H64.49V64.33Q64.49 63.02 63.18 63.02H26.83Q25.34 63.02 25.34 61.53V54.40Q25.34 52.91 26.83 52.91Z",
  "M26.83 66.61H59.27Q60.76 66.61 60.76 68.10V100.54H50.13V77.56Q50.13 76.26 48.83 76.26H26.83Q25.34 76.26 25.34 74.77V68.10Q25.34 66.61 26.83 66.61Z",
  "M26.83 79.75H45.10Q46.59 79.75 46.59 81.24V99.05Q46.59 100.54 45.10 100.54H26.83Q25.34 100.54 25.34 99.05V81.24Q25.34 79.75 26.83 79.75Z",
];
const COUNTS = [150, 150, 130, 80];

type Point = { x: number; y: number };
type Harmonic = { freq: number; amp: number; phase: number };

function rgba(hex: string, alpha: number) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${alpha})`;
}

function samplePath(d: string) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.style.position = "absolute";
  svg.style.left = "-99999px";
  svg.setAttribute("viewBox", "0 0 1000 1000");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", d);
  svg.appendChild(path);
  document.body.appendChild(svg);
  const length = path.getTotalLength();
  const points: Point[] = [];
  for (let i = 0; i < 150; i += 1) {
    const point = path.getPointAtLength((i / 150) * length);
    points.push({ x: point.x, y: point.y });
  }
  document.body.removeChild(svg);
  return points;
}

function harmonics(points: Point[]) {
  const n = points.length;
  const result: Harmonic[] = [];
  const cos = points.map((_, i) => Math.cos((2 * Math.PI * i) / n));
  const sin = points.map((_, i) => Math.sin((2 * Math.PI * i) / n));
  for (let k = 0; k < n; k += 1) {
    let re = 0;
    let im = 0;
    for (let i = 0; i < n; i += 1) {
      const turn = (k * i) % n;
      re += points[i].x * cos[turn] + points[i].y * sin[turn];
      im += points[i].y * cos[turn] - points[i].x * sin[turn];
    }
    result.push({
      freq: k <= n / 2 ? k : k - n,
      amp: Math.sqrt(re * re + im * im) / n,
      phase: Math.atan2(im, re),
    });
  }
  return result.filter((item) => item.freq !== 0).sort((a, b) => b.amp - a.amp);
}

function startHeroCanvas(
  canvas: HTMLCanvasElement,
  options: { center: Point; size: number; origin: Point; originYPx: number; fidelityScale: number; maxDpr: number },
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => undefined;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const samples = PATHS.map(samplePath);
  const series = samples.map(harmonics);
  const centroids = samples.map((points) => {
    let x = 0;
    let y = 0;
    points.forEach((point) => {
      x += point.x;
      y += point.y;
    });
    return { x: x / points.length, y: y / points.length };
  });
  // The symbol and the drawn line live on layers that only cover the symbol, so a frame copies few pixels.
  const trail = document.createElement("canvas");
  const trailCtx = trail.getContext("2d");
  const still = document.createElement("canvas");
  const stillCtx = still.getContext("2d");
  const box = { x: 0, y: 0, w: 1, h: 1 };
  const paths = PATHS.map((d) => new Path2D(d));
  const shifted: Harmonic[][] = samples.map(() => []);
  const counts = COUNTS.map((count) => Math.max(1, Math.round(count * options.fidelityScale)));
  const chains = counts.map((count, index) =>
    Array.from({ length: Math.min(count, series[index].length + 1) + 1 }, () => ({ x: 0, y: 0 })),
  );

  let width = 0;
  let height = 0;
  let scale = 1;
  let ox = 0;
  let oy = 0;
  let originX = 0;
  let originY = 0;
  let px = 0;
  let py = 0;
  const fill = rgba("#cdbcae", 0.2);
  const stroke = rgba("#cdbcae", 0.5);
  const arm = rgba("#cdbcae", 0.5);
  const teal = "#5c7fc4";
  const brand = "#d8583b";

  const drawGlyphs = (target: CanvasRenderingContext2D, alpha: number) => {
    target.save();
    target.translate(ox, oy);
    target.scale(scale, scale);
    target.lineWidth = 0.5 / scale;
    if (alpha > 0.001) {
      target.globalAlpha = alpha;
      target.fillStyle = fill;
      paths.forEach((path) => target.fill(path));
      target.globalAlpha = 1;
    }
    target.strokeStyle = stroke;
    paths.forEach((path) => target.stroke(path));
    target.restore();
  };

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    const dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, options.maxDpr));
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    scale = Math.min((Math.min(width, height) * options.size) / 140, 8);
    ox = width * options.center.x - (116 * scale) / 2;
    oy = height * options.center.y - (140 * scale) / 2;
    originX = width * options.origin.x;
    originY = options.originYPx;
    px = (originX - ox) / scale;
    py = (originY - oy) / scale;
    box.x = Math.floor(ox + 20 * scale);
    box.y = Math.floor(oy + 32 * scale);
    box.w = Math.ceil(76 * scale);
    box.h = Math.ceil(75 * scale);
    [trail, still].forEach((layer) => {
      layer.width = Math.round(box.w * dpr);
      layer.height = Math.round(box.h * dpr);
      layer.getContext("2d")?.setTransform(dpr, 0, 0, dpr, -box.x * dpr, -box.y * dpr);
    });
    if (stillCtx) drawGlyphs(stillCtx, 1);
    samples.forEach((_, index) => {
      const dx = centroids[index].x - px;
      const dy = centroids[index].y - py;
      shifted[index] = [{ freq: 0, amp: Math.hypot(dx, dy), phase: Math.atan2(dy, dx) }, ...series[index]];
    });
  };
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);

  const reconstruct = (items: Harmonic[], t: number, count: number, chain: Point[]) => {
    const limit = Math.min(count, items.length);
    let x = 0;
    let y = 0;
    chain[0].x = px * scale + ox;
    chain[0].y = py * scale + oy;
    for (let i = 0; i < limit; i += 1) {
      x += items[i].amp * Math.cos(items[i].freq * t + items[i].phase);
      y += items[i].amp * Math.sin(items[i].freq * t + items[i].phase);
      chain[i + 1].x = (x + px) * scale + ox;
      chain[i + 1].y = (y + py) * scale + oy;
    }
    return limit;
  };

  const drawArms = (chain: Point[], items: Harmonic[], count: number) => {
    ctx.lineWidth = 0.5;
    ctx.strokeStyle = arm;
    ctx.beginPath();
    for (let i = 0; i < count; i += 1) {
      const radius = items[i].amp * scale;
      if (radius < 0.15) break;
      ctx.moveTo(chain[i].x + radius, chain[i].y);
      ctx.arc(chain[i].x, chain[i].y, radius, 0, Math.PI * 2);
    }
    ctx.stroke();
    ctx.strokeStyle = arm;
    ctx.beginPath();
    for (let i = 0; i < count && items[i].amp * scale >= 0.15; i += 1) {
      ctx.moveTo(chain[i].x, chain[i].y);
      ctx.lineTo(chain[i + 1].x, chain[i + 1].y);
    }
    ctx.stroke();
  };

  if (reduced) {
    ctx.clearRect(0, 0, width, height);
    drawGlyphs(ctx, 1);
    ctx.save();
    ctx.translate(ox, oy);
    ctx.scale(scale, scale);
    ctx.strokeStyle = brand;
    ctx.lineWidth = 1.5 / scale;
    paths.forEach((path) => ctx.stroke(path));
    ctx.restore();
    return () => observer.disconnect();
  }

  let mode = 0;
  const last: Array<Point | null> = samples.map(() => null);
  const paintTrail = (target: CanvasRenderingContext2D, from: Point, to: Point) => {
    target.lineCap = "butt";
    target.lineJoin = "round";
    target.beginPath();
    target.moveTo(from.x, from.y);
    target.lineTo(to.x, to.y);
    if (mode === 1) {
      target.globalCompositeOperation = "destination-out";
      target.strokeStyle = "rgba(0,0,0,1)";
      target.lineWidth = 2;
    } else {
      target.strokeStyle = brand;
      target.lineWidth = 1.5;
    }
    target.stroke();
    target.globalCompositeOperation = "source-over";
  };

  let progress = 0;
  let lastTime: number | null = null;
  let frame = 0;
  let running = false;
  const draw = (now: number) => {
    const dt = lastTime === null ? 1 / 60 : Math.min((now - lastTime) / 1000, 0.1);
    lastTime = now;
    ctx.clearRect(0, 0, width, height);
    const t = (2 * Math.PI * progress) / 150;
    ctx.strokeStyle = arm;
    ctx.lineWidth = 0.5;
    ctx.beginPath();
    ctx.moveTo(0, originY);
    ctx.lineTo(width, originY);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(originX, 0);
    ctx.lineTo(originX, height);
    ctx.stroke();
    ctx.drawImage(still, box.x, box.y, box.w, box.h);
    samples.forEach((_, index) => {
      const chain = chains[index];
      const count = reconstruct(shifted[index], t, counts[index], chain);
      const tip = chain[count];
      const prev = last[index];
      if (prev && trailCtx) paintTrail(trailCtx, prev, tip);
      last[index] = { x: tip.x, y: tip.y };
      drawArms(chain, shifted[index], count);
    });
    ctx.drawImage(trail, box.x, box.y, box.w, box.h);
    last.forEach((point) => {
      if (!point) return;
      ctx.beginPath();
      ctx.arc(point.x, point.y, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = teal;
      ctx.fill();
    });
    progress += 0.15 * dt * 60;
    if (progress >= 150) {
      progress -= 150;
      last.fill(null);
      if (mode === 0) mode = 1;
      else {
        mode = 0;
        trailCtx?.clearRect(0, 0, width, height);
      }
    }
    if (running) frame = requestAnimationFrame(draw);
  };

  const io = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        if (!running) {
          running = true;
          lastTime = null;
          frame = requestAnimationFrame(draw);
        }
      } else {
        running = false;
        cancelAnimationFrame(frame);
      }
    },
    { rootMargin: "200px" },
  );
  io.observe(canvas);
  return () => {
    running = false;
    cancelAnimationFrame(frame);
    io.disconnect();
    observer.disconnect();
  };
}

type Timeline = Dictionary["about"]["timeline"];

function startTimeline(timeline: Timeline) {
  const section = document.getElementById("about-timeline");
  const canvas = section?.querySelector("canvas");
  const sticky = section?.querySelector<HTMLElement>(".sticky");
  if (!section || !canvas || !sticky) return () => undefined;
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => undefined;
  const years: Array<{ year: string; text: string }> = timeline.flatMap((chapter) => [...chapter.items]);
  const labels = Array.from(section.querySelectorAll<HTMLElement>("[aria-hidden='true'] span"));
  const title = section.querySelector("h3");
  const body = section.querySelector("p");
  const items = years;
  const last = Math.max(0, items.length - 1);
  const span = 48 * Math.max(1, items.length - 2);
  const total = span + 96 + 30;
  const mid = span / total;
  const late = (span + 96) / total;
  const indexAt = (progress: number) =>
    last <= 0 ? 0 : progress <= mid ? (progress / mid) * (last - 1) : progress >= late ? last : last - 1 + (1 - (1 - (progress - mid) / (late - mid)) ** 2);

  let width = 0;
  let height = 0;
  let radius = 0;
  let cx = 0;
  let cy = 0;
  let step = 0.25;
  let major = 64;
  let progress = 0;
  let reveal = 0;

  const resize = () => {
    const rect = sticky.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    const tick = width < 1024 ? 40 : 64;
    step = 16 / tick;
    major = tick;
    const dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, 2));
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    radius = Math.min(1.3 * Math.hypot(width, height), 1.5 * width);
    cx = width / 2;
    cy = 0.45 * height + radius;
  };
  resize();

  const paint = () => {
    ctx.clearRect(0, 0, width, height);
    ctx.lineCap = "round";
    const angle = 16 * indexAt(progress);
    const start = Math.ceil((angle - 42) / step);
    const end = Math.floor((angle + 42) / step);
    for (let i = start; i <= end; i += 1) {
      const delta = i * step - angle;
      const rad = (delta * Math.PI) / 180;
      const fade = Math.min(1, (42 - Math.abs(delta)) / 8);
      if (fade <= 0) continue;
      const appear = Math.max(0, Math.min(1, (reveal - Math.min(0.98, Math.max(0, (delta + 42) / 84)) * 0.62) / 0.38));
      const eased = appear * appear * (3 - 2 * appear);
      if (eased <= 0) continue;
      const majorTick = ((i % major) + major) % major === 0;
      const passed = i >= 0 && i * step <= angle;
      ctx.strokeStyle = passed ? "#5c7fc4" : "#cdbcae";
      ctx.globalAlpha = (passed ? 0.9 : 1) * fade * eased;
      ctx.lineWidth = passed || majorTick ? 1.25 : 0.5;
      const length = majorTick ? 58 : 42;
      const inner = radius - length;
      const outer = radius - length * (1 - eased);
      ctx.beginPath();
      ctx.moveTo(cx + Math.sin(rad) * inner, cy - Math.cos(rad) * inner);
      ctx.lineTo(cx + Math.sin(rad) * outer, cy - Math.cos(rad) * outer);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    const labelRadius = radius + 20;
    labels.forEach((label, index) => {
      const delta = 16 * index - angle;
      const fade = Math.min(1, (42 - Math.abs(delta)) / 8);
      if (fade <= 0) {
        label.style.opacity = "0";
        return;
      }
      const rad = (delta * Math.PI) / 180;
      const x = cx + Math.sin(rad) * labelRadius;
      const y = cy - Math.cos(rad) * labelRadius;
      const appear = Math.max(0, Math.min(1, (reveal - Math.min(0.98, Math.max(0, (delta + 42) / 84)) * 0.62) / 0.38));
      const eased = appear * appear * (3 - 2 * appear);
      label.style.opacity = String(fade * eased);
      label.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px) rotate(${delta}deg)`;
      label.style.color = 16 * index <= angle ? "#5c7fc4" : "#cdbcae";
    });
    const current = Math.min(items.length - 1, Math.max(0, Math.floor(indexAt(progress))));
    const chapter = timeline.find((entry) => entry.items.some((item) => item.year === items[current].year));
    if (title && chapter && (title.textContent ?? "") !== chapter.title) {
      const revealed = title.dataset.fadeRevealed === "true";
      writeFadeMarkup(title, chapter.title, revealed ? 1 : 0, "inline");
      if (revealed) title.dataset.fadeRevealed = "true";
    }
    if (body && (body.textContent ?? "") !== items[current].text) {
      const revealed = body.dataset.fadeRevealed === "true";
      writeFadeMarkup(body, items[current].text, revealed ? 1 : 0, "inline");
      if (revealed) body.dataset.fadeRevealed = "true";
    }
  };
  paint();

  const state = { p: 0 };
  const tween = gsap.fromTo(state, { p: 0 }, { p: 1, ease: "none", onUpdate: () => {
    progress = state.p;
    paint();
  } });
  const trigger = ScrollTrigger.create({
    trigger: section,
    start: "top top",
    end: "bottom bottom",
    scrub: 1,
    animation: tween,
    onRefresh: () => {
      resize();
      paint();
    },
  });
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let intro: gsap.core.Tween | null = null;
  let enter: ScrollTrigger | null = null;
  if (reduced) {
    reveal = 1;
    paint();
  } else {
    const value = { v: 0 };
    enter = ScrollTrigger.create({
      trigger: section,
      start: "top 100%",
      onEnter: () => {
        intro?.kill();
        intro = gsap.fromTo(value, { v: 0 }, {
          v: 1,
          duration: 1.7,
          ease: "power2.out",
          onUpdate: () => {
            reveal = value.v;
            paint();
          },
        });
      },
      onLeaveBack: () => {
        intro?.reverse();
      },
    });
  }

  const onResize = () => {
    resize();
    paint();
  };
  window.addEventListener("resize", onResize);
  return () => {
    trigger.kill();
    tween.kill();
    enter?.kill();
    intro?.kill();
    window.removeEventListener("resize", onResize);
  };
}

export function AboutCanvas({ timeline }: { timeline: Timeline }) {
  useEffect(() => {
    const stops: Array<() => void> = [];
    const mobile = document.querySelector<HTMLCanvasElement>("#about-hero .lg\\:hidden canvas");
    const desktop = document.querySelector<HTMLCanvasElement>("#about-hero .lg\\:block canvas");
    // Only one of the two is on screen. The other starts if the window changes size.
    const wide = window.matchMedia("(min-width: 1024px)");
    const started = new Set<HTMLCanvasElement>();
    const startVisible = () => {
      const canvas = wide.matches ? desktop : mobile;
      if (!canvas || started.has(canvas)) return;
      started.add(canvas);
      stops.push(
        startHeroCanvas(
          canvas,
          wide.matches
            ? { center: { x: 0.8, y: 0.36 }, size: 0.75, origin: { x: 1, y: 0 }, originYPx: 0, fidelityScale: 1, maxDpr: 2 }
            : { center: { x: 0.5, y: 0.42 }, size: 0.62, origin: { x: 1, y: 0 }, originYPx: 0, fidelityScale: 0.5, maxDpr: 1.5 },
        ),
      );
    };
    startVisible();
    wide.addEventListener("change", startVisible);
    stops.push(() => wide.removeEventListener("change", startVisible));
    stops.push(startTimeline(timeline));

    const hero = document.getElementById("about-hero");
    const movers = [
      { el: document.querySelector<HTMLElement>("#about-hero .lg\\:hidden"), distance: 100 },
      { el: document.querySelector<HTMLElement>("#about-hero .absolute.inset-x-0"), distance: 185 },
    ];
    const triggers: ScrollTrigger[] = [];
    if (hero && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      movers.forEach(({ el, distance }) => {
        if (!el) return;
        triggers.push(
          ScrollTrigger.create({
            trigger: hero,
            start: "top top",
            end: "bottom bottom",
            onUpdate: (self) => {
              const span = self.end - self.start;
              if (span <= 0) return;
              const travel = Math.min(0.4, Math.max(0, 1 - (distance / 100) * window.innerHeight / span));
              gsap.set(el, { y: travel * self.progress * span });
            },
          }),
        );
      });
    }

    return () => {
      stops.forEach((stop) => stop());
      triggers.forEach((trigger) => trigger.kill());
    };
  }, [timeline]);

  return null;
}

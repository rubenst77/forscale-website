"use client";

import { useEffect, useRef } from "react";
import { runWhileVisible } from "@/tribe/components/onVisible";

const TAU = Math.PI * 2;

type Point = [number, number];

export type LissajousProps = {
  shape?: "lissajous" | "circles" | "spiral" | "spiro" | "rose" | "arcs" | "orbits" | "hexagon" | "honeycomb";
  size?: number;
  color?: string;
  padding?: number;
  a?: number;
  b?: number;
  delta?: number;
  turns?: number;
  rings?: number;
  samples?: number;
  animation?: "none" | "phase" | "scan" | "reveal" | "spin" | "pulse" | "draw" | "build";
  duration?: number;
  dither?: boolean;
  ditherGap?: number;
  ditherDot?: number;
  contrast?: number;
  uniformDots?: boolean;
  grid?: boolean;
  gridOpacity?: number;
  gridDot?: number;
  className?: string;
  ariaLabel?: string;
};

function lissajousPath(a: number, b: number, delta: number, samples: number, amplitude: number): Point[] {
  const points: Point[] = [];
  for (let i = 0; i <= samples; i += 1) {
    const t = (i / samples) * TAU;
    points.push([50 + amplitude * Math.sin(a * t + delta), 50 + amplitude * Math.sin(b * t)]);
  }
  return points;
}

function circlePath(radius: number, samples: number): Point[] {
  const points: Point[] = [];
  for (let i = 0; i <= samples; i += 1) {
    const t = (i / samples) * TAU;
    points.push([50 + radius * Math.cos(t), 50 + radius * Math.sin(t)]);
  }
  return points;
}

function ringRadii(count: number, amplitude: number, gap?: number) {
  if (gap != null) return Array.from({ length: count }, (_, index) => Math.max(0, amplitude - index * gap));
  return Array.from({ length: count }, (_, index) => (amplitude * (count - index)) / count);
}

function shapePaths(
  shape: NonNullable<LissajousProps["shape"]>,
  opts: { a: number; b: number; delta: number; turns: number; rings: number; samples: number; amplitude: number },
): Point[][] {
  if (shape === "circles") return ringRadii(opts.rings, opts.amplitude).map((radius) => circlePath(radius, opts.samples));
  if (shape === "spiral") {
    const points: Point[] = [];
    const turns = opts.turns * TAU;
    for (let i = 0; i <= opts.samples; i += 1) {
      const t = i / opts.samples;
      points.push([50 + t * opts.amplitude * Math.cos(t * turns), 50 + t * opts.amplitude * Math.sin(t * turns)]);
    }
    return [points];
  }
  return [lissajousPath(opts.a, opts.b, opts.delta, opts.samples, opts.amplitude)];
}

function revealWindows(
  animation: NonNullable<LissajousProps["animation"]>,
  elapsed: number,
  pathIndex: number,
  pathCount: number,
  duration: number,
  stagger: number,
  reduced: boolean,
): Array<[number, number]> {
  if (reduced || animation === "phase" || animation === "none" || animation === "scan" || animation === "spin") return [[0, 1]];
  if (animation === "reveal") {
    const t = (elapsed % duration) / duration;
    if (t < 0.45) {
      const head = (t / 0.45) * 0.25;
      return [
        [0, head],
        [0.5 - head, 0.5 + head],
        [1 - head, 1],
      ];
    }
    if (t < 0.55) return [[0, 1]];
    const tail = ((t - 0.55) / 0.45) * 0.25;
    return tail >= 0.25
      ? []
      : [
          [tail, 0.5 - tail],
          [0.5 + tail, 1 - tail],
        ];
  }
  const local = elapsed - pathIndex * stagger;
  if (local < 0) return [];
  const t = (local % duration) / duration;
  if (t < 0.45) return [[0, t / 0.45]];
  if (t < 0.55) return [[0, 1]];
  return [[(t - 0.55) / 0.45, 1]];
}

export function Lissajous({
  shape = "lissajous",
  size = 88,
  color = "currentColor",
  padding = 4,
  a = 3,
  b = 2,
  delta = 0,
  turns = 3,
  rings = 3,
  samples = 512,
  animation = "none",
  duration = 6000,
  ditherGap = 9,
  ditherDot = 3,
  contrast = 5,
  uniformDots = false,
  grid = false,
  gridOpacity = 0.15,
  gridDot = 2,
  className = "",
  ariaLabel = "Lissajous figure",
}: LissajousProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pixel = Math.round(size * Math.max(1, Math.min(window.devicePixelRatio || 1, 2)));
    canvas.width = pixel;
    canvas.height = pixel;
    const scale = pixel / 100;
    const gap = ditherGap * scale;
    const half = gap / 2;
    const dot = ditherDot * scale;
    const gridRadius = (uniformDots ? ditherDot : gridDot) * scale;
    const reach = gap * Math.SQRT1_2;
    const amplitude = 50 - padding;
    const stagger = 0.12 * duration;
    const phaseSpin = shape === "lissajous" && animation === "phase" && !reduced;

    // The background grid never changes, so it is one path, built once.
    let gridPath: Path2D | null = null;
    if (grid && gridRadius >= 0.25) {
      gridPath = new Path2D();
      for (let x = half - gap; x <= pixel + gap; x += gap) {
        for (let y = half - gap; y <= pixel + gap; y += gap) {
          gridPath.moveTo(x + gridRadius, y);
          gridPath.arc(x, y, gridRadius, 0, TAU);
        }
      }
    }

    let start: number | null = null;
    let lastKey = "";

    const draw = (now: number) => {
      if (start == null) start = now;
      const elapsed = now - start;
      const phase = phaseSpin ? delta + ((elapsed / duration) % 1) * TAU : delta;

      let paths: Point[][];
      if (animation === "scan") {
        const count = Math.max(1, rings);
        paths = [];
        for (let i = 0; i < count; i += 1) {
          const radius = 77.5 * ((elapsed / duration + i / count) % 1);
          paths.push(circlePath(radius, samples));
        }
      } else {
        paths = shapePaths(shape, { a, b, delta: phase, turns, rings, samples, amplitude });
      }

      if (animation === "spin" && !reduced) {
        const angle = (elapsed / duration) * TAU;
        paths = paths.map((path, index) => {
          const signed = (index % 2 === 0 ? 1 : -1) * angle;
          const cos = Math.cos(signed);
          const sin = Math.sin(signed);
          return path.map(([x, y]) => {
            const dx = x - 50;
            const dy = y - 50;
            return [50 + dx * cos - dy * sin, 50 + dx * sin + dy * cos] as Point;
          });
        });
      }

      const occupied = new Map<number, { d: number; x: number; y: number }>();
      paths.forEach((path, pathIndex) => {
        const windows = revealWindows(animation, elapsed, pathIndex, paths.length, duration, stagger, reduced);
        if (windows.length === 0) return;
        let length = 0;
        for (let i = 1; i < path.length; i += 1) {
          length += Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]);
        }
        length = length || 1;
        let walked = 0;
        for (let i = 0; i < path.length; i += 1) {
          if (i > 0) walked += Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]);
          const along = walked / length;
          if (!windows.some(([from, to]) => along >= from && along <= to)) continue;
          const px = path[i][0] * scale;
          const py = path[i][1] * scale;
          const gx = Math.round((px - half) / gap);
          const gy = Math.round((py - half) / gap);
          const sx = half + gx * gap;
          const sy = half + gy * gap;
          if (sx < 0 || sx > pixel || sy < 0 || sy > pixel) continue;
          const dist = Math.hypot(px - sx, py - sy);
          const key = 100000 * gy + gx;
          const prev = occupied.get(key);
          if (!prev || dist < prev.d) occupied.set(key, { d: dist, x: sx, y: sy });
        }
      });

      if (uniformDots) {
        // With even dots the picture only changes when a dot switches on or off.
        const key = [...occupied.keys()].sort((x, y) => x - y).join();
        if (key === lastKey) return;
        lastKey = key;
      }
      ctx.clearRect(0, 0, pixel, pixel);
      ctx.fillStyle = color;
      if (gridPath) {
        ctx.globalAlpha = gridOpacity;
        ctx.fill(gridPath);
        ctx.globalAlpha = 1;
      }
      ctx.beginPath();
      occupied.forEach((cell) => {
        const closeness = Math.max(0, 1 - cell.d / reach);
        const radius = uniformDots ? dot : dot * Math.min(1, closeness * contrast);
        if (radius < 0.25) return;
        ctx.moveTo(cell.x + radius, cell.y);
        ctx.arc(cell.x, cell.y, radius, 0, TAU);
      });
      ctx.fill();
    };

    if (reduced) {
      draw(0);
      return;
    }
    return runWhileVisible(canvas, draw);
  }, [
    a,
    animation,
    b,
    color,
    contrast,
    delta,
    ditherDot,
    ditherGap,
    duration,
    grid,
    gridDot,
    gridOpacity,
    padding,
    rings,
    samples,
    shape,
    size,
    turns,
    uniformDots,
  ]);

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label={ariaLabel}
      width={size}
      height={size}
      className={className}
      style={{ width: size, height: size }}
    />
  );
}

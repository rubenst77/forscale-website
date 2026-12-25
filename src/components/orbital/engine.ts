export type HeroText = { heading: string; caption: string };
export type ScrollText = { sentences: string[]; selector: string };
export type OverlayDots = {
  colors: string[];
  blendMode: GlobalCompositeOperation;
  sizeMul: number;
  trailFrames: number;
  fadeVh: number;
  minShrink: number;
};
export type BaseColorFade = {
  colors: Array<string | null>;
  fadeVh: number;
  shift?: { selector: string; colors: Array<string | null> };
};

export type EngineProps = {
  numRails: number;
  circleSize: number;
  railSpacing: number;
  xOffset: number;
  clampXOffset: boolean;
  speed: number;
  dotSize: number;
  uniformDots: boolean;
  dotScale: number;
  dotStagger: number;
  trailSize: number;
  draw: number;
  tilt: number;
  rotation: number;
  pan: number;
  restTilt: number;
  restPan: number;
  yOffset: number;
  showOuter: boolean;
  showInner: boolean;
  showRails: boolean;
  phase: boolean;
  overlap: boolean;
  showConnections: boolean;
  showCrown: boolean;
  crownDensity: number;
  meridians: number;
  meridianSpread: number;
  meridianDraw: number;
  showIntersections: boolean;
  spinRings: boolean;
  uniformSpin: boolean;
  ringSpinScale: number;
  peelRings: boolean;
  ringSeed: number;
  ringDots: boolean;
  solidRings: boolean;
  ringOrbit: number;
  activeRing: number;
  spinDriver: number;
  flatHalo: number;
  circleColor: string;
  background: string | null;
  heroText: HeroText | null;
  scrollText: ScrollText | null;
  staticText: boolean;
  dotBlendMode: GlobalCompositeOperation;
  overlayDots: OverlayDots | null;
  baseColorFade: BaseColorFade | null;
  /** A new number means the page jumped: show the scene at once, with no travel and no trails. */
  snap: number;
};

type Glyph = {
  ch: string;
  x: number;
  baseline: number;
  block: number;
  orderIndex: number;
};

type TextLayout = {
  glyphs: Glyph[];
  headingFont: string;
  captionFont: string;
  headingCount: number;
  captionCount: number;
  headingCenter: { x: number; y: number };
};

type SentenceLayout = {
  glyphs: Glyph[];
  font: string;
  count: number;
  center: { x: number; y: number };
};

type Rail = {
  angle: number;
  targetAngle: number;
  alpha: number;
  targetAlpha: number;
  dying: boolean;
  colorIndex: number;
  stagger: number;
};

const BRAND = "#d8583b";
const FOREGROUND = "#070a14";
const TERTIARY = "#cdbcae";
const DOT_COLORS = ["#5C7FC4", "#D8583B", "#F4A28B", "#1C2B4F"];
const TAU = Math.PI * 2;
const GLOW_STOPS: [number, number][] = [
  [0, 0.58],
  [0.28, 0.52],
  [0.55, 0.36],
  [0.78, 0.16],
  [1, 0],
];

function clamp01(n: number) {
  return n < 0 ? 0 : n > 1 ? 1 : n;
}
function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}
function easeOutExpo(t: number) {
  return t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
}
function easeInOutQuad(t: number) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}
function hash(n: number) {
  const t = 43758.5453 * Math.sin(12.9898 * n + 78.233);
  return t - Math.floor(t);
}
function mixHex(a: string, b: string, t: number) {
  const n = parseInt(a.slice(1), 16);
  const l = parseInt(b.slice(1), 16);
  const ch = (x: number, y: number) => Math.round(x + (y - x) * t);
  return `rgb(${ch(n >> 16, l >> 16)},${ch((n >> 8) & 255, (l >> 8) & 255)},${ch(n & 255, l & 255)})`;
}
function shuffle(n: number) {
  const order = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const ranks = Array(n);
  order.forEach((value, index) => {
    ranks[value] = index;
  });
  return ranks as number[];
}

function wrapText(text: string, measure: (value: string) => number, maxWidth: number, tracking: number) {
  const lines: string[] = [];
  const paragraphs = text.split(/\n/);
  paragraphs.forEach((paragraph, index) => {
    const words = paragraph.split(" ").filter(Boolean);
    let current = "";
    for (const word of words) {
      const next = current ? `${current} ${word}` : word;
      const width = measure(next) + Math.max(0, [...next].length - 1) * tracking;
      if (current && width > maxWidth) {
        lines.push(current);
        current = word;
      } else {
        current = next;
      }
    }
    if (current || index < paragraphs.length - 1) lines.push(current);
  });
  return lines;
}

/** Same number of lines, with similar lengths, so no language leaves one word alone at the end. */
function balanceText(text: string, measure: (value: string) => number, maxWidth: number, tracking: number) {
  const count = wrapText(text, measure, maxWidth, tracking).length;
  if (count < 2) return wrapText(text, measure, maxWidth, tracking);
  let low = maxWidth / count;
  let high = maxWidth;
  for (let i = 0; i < 9; i += 1) {
    const middle = (low + high) / 2;
    if (wrapText(text, measure, middle, tracking).length > count) low = middle;
    else high = middle;
  }
  return wrapText(text, measure, high, tracking);
}

function layoutBlock(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  text: string,
  font: string,
  tracking: number,
  maxWidth: number,
  lineHeight: number,
  baselineFactor: number,
  anchor: "center" | "bottom",
  block: number,
  glyphs: Glyph[],
  bottom = 40,
  offsetY = 0,
) {
  ctx.font = font;
  const lines = balanceText(text, (value) => ctx.measureText(value).width, maxWidth, tracking);
  const blockH = lines.length * lineHeight;
  const top = anchor === "center" ? height / 2 - blockH / 2 + offsetY : height - bottom - blockH;
  lines.forEach((line, lineIndex) => {
    const chars = [...line];
    const x = (width - (ctx.measureText(line).width + Math.max(0, chars.length - 1) * tracking)) / 2;
    for (let i = 0; i < chars.length; i += 1) {
      if (chars[i] === " ") continue;
      const glyphX = x + ctx.measureText(line.slice(0, i + 1)).width - ctx.measureText(chars[i]).width + i * tracking;
      glyphs.push({
        ch: chars[i],
        x: glyphX,
        baseline: top + lineIndex * lineHeight + baselineFactor,
        block,
        orderIndex: 0,
      });
    }
  });
  return { topY: top, blockH };
}

function glyphPaint(glyph: Glyph, count: number, appear: number, fade: number) {
  const stagger = 0.325 / Math.max(count, 1);
  const raw = clamp01((appear - glyph.orderIndex * stagger) / 0.175);
  const eased = raw <= 0 ? 0 : raw >= 1 ? 1 : 1 - (1 - raw) * (1 - raw);
  let opacity = eased;
  let color = eased >= 1 ? FOREGROUND : BRAND;
  if (fade > 0) {
    const local = 2 * fade - glyph.orderIndex / Math.max(count, 1);
    if (local > 0) {
      if (local < 0.2) color = mixHex(FOREGROUND, BRAND, local / 0.2);
      else {
        color = BRAND;
        opacity = Math.min(opacity, clamp01(1 - (local - 0.2) / 0.8));
      }
    }
  }
  return { opacity, color };
}

export function startOrbitalEngine(
  canvas: HTMLCanvasElement,
  getProps: () => EngineProps | null,
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => undefined;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let blank = false;
  // Always starts at full sharpness. If the computer stays slow for a while, the canvas uses fewer
  // pixels, and it goes back to full sharpness as soon as there is room again.
  let quality = 2;
  let pace = 16;
  let slowFor = 0;
  let fastFor = 0;
  let paceBefore = 0;
  let drops = 0;
  let waitUntil = performance.now() + 3000;
  let snapKey = 0;
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, quality);
    const rect = canvas.getBoundingClientRect();
    width = rect.width || window.innerWidth;
    height = rect.height || window.innerHeight;
    const nextW = Math.round(width * dpr);
    const nextH = Math.round(height * dpr);
    if (canvas.width !== nextW || canvas.height !== nextH) {
      canvas.width = nextW;
      canvas.height = nextH;
      blank = false;
    }
  };
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  const setQuality = (next: number, now: number) => {
    quality = next;
    pace = 16;
    slowFor = 0;
    fastFor = 0;
    waitUntil = now + 1500;
    resize();
  };
  // Coming back from another tab is always a fresh start.
  const onReturn = () => {
    if (document.hidden) return;
    drops = 0;
    setQuality(2, performance.now() + 1500);
  };
  document.addEventListener("visibilitychange", onReturn);

  let fontsReady = false;
  Promise.all([
    document.fonts.load('400 60px "Newsreader"'),
    document.fonts.load('400 14px "Hanken Grotesk"'),
  ])
    .then(() => {
      fontsReady = true;
    })
    .catch(() => {
      fontsReady = true;
    });

  let frame = 0;
  let last = 0;
  let phase = 0;
  let rails: Rail[] = [];
  let railCount = -1;
  let overlapFlag = false;
  let spacing = 0;
  let outer = 0;
  let inner = 0;
  let railsShow = 0;
  let phaseShow = 0;
  let overlapShow = 1;
  let connections = 0;
  let crown = 0;
  let drawAmt = 0;
  let tilt = 0;
  let rotation = 0;
  let pan = 0;
  let dotSize = 24;
  let dotScale = 1;
  let speed = 100;
  let trailSize = 20;
  let circleSize = 60;
  let xOffset = 0;
  let yOffset = 0;
  let colorFade = 1;
  let colorShift = 0;
  let overlayShrink = 1;
  let headingLayout: TextLayout | null = null;
  let headingKey = "";
  let headingStart = -1;
  let sentences: SentenceLayout[] = [];
  let sentenceKey = "";
  let sentenceAppear: number[] = [];
  let sentenceScale: number[] = [];
  let sentenceLast = -1;
  let trail: { x: number; y: number }[][] = [];
  let innerTrail: { x: number; y: number }[][] = [];
  let overlayTrail: { x: number; y: number }[][] = [];
  let overlayClock = 0;
  let overlayPrev: { x: number; y: number }[] = [];
  let prevDots: { x: number; y: number }[] = [];
  let morph = 1;
  let morphKey = "";
  let ringSpin = 0;
  let lastSpinDriver: number | null = null;
  let glowLayer: CanvasRenderingContext2D | null = null;

  const approach = (current: number, target: number, dt: number, rate: number) =>
    target > current ? Math.min(target, current + rate * dt) : Math.max(target, current - rate * dt);

  const glowSprites = new Map<string, HTMLCanvasElement>();
  const glowSprite = (color: string) => {
    const cached = glowSprites.get(color);
    if (cached) return cached;
    const sprite = document.createElement("canvas");
    sprite.width = 128;
    sprite.height = 128;
    const glow = sprite.getContext("2d");
    if (glow) {
      const n = parseInt(color.slice(1), 16);
      const stop = (alpha: number) => `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${alpha})`;
      const gradient = glow.createRadialGradient(64, 64, 0, 64, 64, 64);
      GLOW_STOPS.forEach(([at, alpha]) => gradient.addColorStop(at, stop(alpha)));
      glow.fillStyle = gradient;
      glow.fillRect(0, 0, 128, 128);
    }
    glowSprites.set(color, sprite);
    return sprite;
  };

  const draw = (now: number) => {
    frame = requestAnimationFrame(draw);
    const time = now / 1000;
    const gap = last ? now - last * 1000 : 0;
    const dt = Math.min(gap / 1000, 0.1);
    last = time;
    if (gap > 0 && gap < 90 && now > waitUntil) {
      pace += (gap - pace) * 0.06;
      slowFor = pace > 23 ? slowFor + gap : 0;
      fastFor = pace < 18.5 ? fastFor + gap : 0;
      if (quality === 2 && dpr > 1.5 && drops < 3 && slowFor > 2500) {
        paceBefore = pace;
        setQuality(1.5, now);
        drops += 1;
      } else if (quality < 2 && (fastFor > 4000 || (slowFor > 1500 && pace > paceBefore * 0.85))) {
        // There is room again, or fewer pixels did not help. Either way, sharp is better.
        if (slowFor > 1500) drops = 3;
        setQuality(2, now);
      }
    }
    const props = getProps();
    if (!props) {
      if (!blank) ctx.clearRect(0, 0, canvas.width, canvas.height);
      blank = true;
      return;
    }
    const snapped = props.snap !== snapKey;
    if (snapped) {
      snapKey = props.snap;
      trail = [];
      innerTrail = [];
      overlayTrail = [];
      overlayPrev = [];
      prevDots = [];
    }
    const ease = snapped ? 10 : dt;
    const follow = Math.min(1, 6 * ease);

    tilt = lerp(tilt, props.tilt, follow);
    rotation = lerp(rotation, props.rotation, follow);
    pan = lerp(pan, props.pan, follow);
    dotSize = lerp(dotSize, props.dotSize, follow);
    dotScale = lerp(dotScale, props.dotScale, follow);
    speed = lerp(speed, props.speed, follow);
    trailSize = lerp(trailSize, props.trailSize, follow);
    circleSize = lerp(circleSize, props.circleSize, follow);
    xOffset = lerp(xOffset, props.xOffset, follow);
    yOffset = lerp(yOffset, props.yOffset, follow);

    phase += (speed / 50) * dt;
    const count = Math.max(0, Math.round(props.numRails));
    const railSpacing = props.railSpacing > 0 ? (props.railSpacing * Math.PI) / 180 : props.phase ? Math.PI / Math.max(count, 1) : TAU / Math.max(count, 1);

    if (count !== railCount) {
      const live = rails.filter((rail) => !rail.dying);
      const keep = Math.min(live.length, count);
      const next: Rail[] = [];
      for (let i = 0; i < keep; i += 1) {
        next.push({ ...live[i], targetAngle: -i * railSpacing, dying: false, targetAlpha: 1, colorIndex: i });
      }
      const first = railCount < 0;
      for (let i = keep; i < count; i += 1) {
        const angle = -i * railSpacing;
        next.push({
          angle: first ? angle : 0,
          targetAngle: angle,
          alpha: 0,
          targetAlpha: 1,
          dying: false,
          colorIndex: i,
          stagger: first ? -i * ((props.dotStagger * Math.PI) / 180) : 0,
        });
      }
      rails.filter((rail) => rail.dying).forEach((rail) => next.push(rail));
      for (let i = count; i < live.length; i += 1) {
        next.push({ ...live[i], targetAlpha: 0, dying: true });
      }
      rails = next;
      railCount = count;
      overlapFlag = props.phase;
      trail = [];
      innerTrail = [];
      prevDots = [];
      morph = 1;
    } else if (props.phase !== overlapFlag || railSpacing !== spacing) {
      rails.filter((rail) => !rail.dying).forEach((rail, index) => {
        rail.targetAngle = -index * railSpacing;
      });
      overlapFlag = props.phase;
    }
    spacing = railSpacing;

    const staggerRad = (props.dotStagger * Math.PI) / 180;
    rails.forEach((rail, index) => {
      let delta = rail.targetAngle - rail.angle;
      delta -= TAU * Math.round(delta / TAU);
      rail.angle += delta * Math.min(1, 6 * ease);
      let staggerDelta = -index * staggerRad - rail.stagger;
      staggerDelta -= TAU * Math.round(staggerDelta / TAU);
      rail.stagger += staggerDelta * Math.min(1, 2 * ease);
      rail.alpha = rail.targetAlpha > rail.alpha ? Math.min(rail.targetAlpha, rail.alpha + 6 * ease) : Math.max(rail.targetAlpha, rail.alpha - 6 * ease);
    });
    rails = rails.filter((rail) => !(rail.dying && rail.alpha < 0.005));

    overlapShow = approach(overlapShow, props.overlap ? 1 : 0, ease, 4);
    phaseShow = approach(phaseShow, props.phase ? 1 : 0, ease, 4);
    outer = approach(outer, props.showOuter ? 1 : 0, ease, 4);
    inner = approach(inner, props.showInner ? 1 : 0, ease, 4);
    railsShow = approach(railsShow, props.showRails ? 1 : 0, ease, 4);
    connections = approach(connections, props.showConnections ? 1 : 0, ease, 4);
    crown = props.showCrown ? Math.min(1, crown + 2 * ease) : Math.max(0, crown - 2 * ease);
    const drawTarget = props.draw / 100;
    drawAmt = drawTarget > drawAmt ? Math.min(drawTarget, drawAmt + 2 * ease) : Math.max(drawTarget, drawAmt - 2 * ease);

    // Every shape has faded out (bottom of the page). Keep the last clean frame and do no work.
    const empty = count === 0 && rails.length === 0 && drawAmt <= 0 && crown <= 0 && outer <= 0 && connections <= 0;
    if (empty && blank) return;
    blank = empty;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    if (props.background) {
      ctx.fillStyle = props.background;
      ctx.fillRect(0, 0, width, height);
    }

    const scrollY = window.scrollY;
    const textFade = props.background || props.heroText ? Math.min(1, Math.max(0, (scrollY - 0.3 * height) / (0.2 * height))) : 0;
    if (props.baseColorFade) {
      const t = Math.min(1, scrollY / (height * Math.max(0.01, props.baseColorFade.fadeVh)));
      colorFade = t * t * (3 - 2 * t);
      if (props.baseColorFade.shift) {
        const el = document.querySelector(props.baseColorFade.shift.selector);
        if (el) {
          const top = el.getBoundingClientRect().top;
          const u = Math.max(0, Math.min(1, (0.75 * height - top) / (0.25 * height)));
          colorShift = u * u * (3 - 2 * u);
        } else {
          colorShift = 0;
        }
      }
    } else {
      colorFade = 1;
    }

    const mobileLift = width < 768 ? 0.05 * height * (1 - textFade) : 0;
    const cy = height / 2 - (yOffset / 100) * height - mobileLift;
    const radius = Math.min(width, height) * (circleSize / 100);
    const mobileShift = width < 768 && xOffset > 0;
    const maxShift = props.clampXOffset ? Math.max(0, width / 2 - radius * (mobileShift ? 0.1 : 0.6)) : Infinity;
    const cx = width / 2 + Math.sign(xOffset) * Math.min(Math.abs(xOffset), maxShift);
    const rotationRad = (rotation * Math.PI) / 180;
    if (rotationRad !== 0) {
      ctx.translate(cx, cy);
      ctx.rotate(rotationRad);
      ctx.translate(-cx, -cy);
    }

    const depth = 1.5 * Math.min(width, height);
    const tiltRad = (tilt * Math.PI) / 180;
    const panRad = (pan * Math.PI) / 180;
    const cosT = Math.cos(tiltRad);
    const sinT = Math.sin(tiltRad);
    const cosP = Math.cos(panRad);
    const sinP = Math.sin(panRad);
    const flat = tiltRad === 0 && panRad === 0;
    const dotRadius = dotSize / 2;

    const project = (x: number, y: number) => {
      if (flat) return [x, y] as const;
      const dx = x - cx;
      const dy = y - cy;
      const lifted = dy * sinT;
      const scale = depth / Math.max(1, depth - (-dx * sinP + lifted * cosP));
      return [cx + (dx * cosP + lifted * sinP) * scale, cy + dy * cosT * scale] as const;
    };

    const projectRing = (
      phiX: number,
      phiY: number,
      ringRadius: number,
      angle: number,
      ringTilt: number,
      ringPan: number,
      spin: number,
      ox = 0,
      oy = 0,
      alt = false,
    ) => {
      const gx = ringRadius * Math.cos(angle);
      const gy = ringRadius * Math.sin(angle);
      const x1 = gx * Math.cos(phiY);
      const y1 = -gx * Math.sin(phiY);
      const c1 = Math.cos(phiX);
      const s1 = Math.sin(phiX);
      const y2 = gy * c1 - y1 * s1;
      const z2 = gy * s1 + y1 * c1;
      const cs = Math.cos(spin);
      const ss = Math.sin(spin);
      let x3: number;
      let y3: number;
      let z3: number;
      if (alt) {
        x3 = x1 * cs + z2 * ss;
        z3 = -x1 * ss + z2 * cs;
        y3 = y2;
      } else {
        x3 = x1 * cs - y2 * ss;
        y3 = x1 * ss + y2 * cs;
        z3 = z2;
      }
      const ct = Math.cos(ringTilt);
      const st = Math.sin(ringTilt);
      const y4 = y3 * ct - z3 * st;
      const z4 = y3 * st + z3 * ct;
      const cp = Math.cos(ringPan);
      const sp = Math.sin(ringPan);
      const x5 = x3 * cp + z4 * sp;
      const scale = depth / Math.max(1, depth - (-x3 * sp + z4 * cp));
      return [cx + ox + x5 * scale, cy + oy + y4 * scale] as const;
    };

    const strokeRing = (x: number, y: number, r: number, start = 0, span = TAU, steps = 80) => {
      const drawn = Math.round(steps * drawAmt);
      if (drawn < 1) return;
      ctx.beginPath();
      for (let i = 0; i <= drawn; i += 1) {
        const a = start + (i / steps) * span;
        const [px, py] = project(x + r * Math.cos(a), y + r * Math.sin(a));
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      if (drawAmt >= 1) ctx.closePath();
      ctx.stroke();
    };

    const strokeMeridian = (
      phiX: number,
      phiY: number,
      ringTilt: number,
      ringPan: number,
      spin: number,
      ox = 0,
      oy = 0,
      alt = false,
    ) => {
      ctx.beginPath();
      for (let i = 0; i <= 80; i += 1) {
        const [px, py] = projectRing(phiX, phiY, radius, (i / 80) * TAU, ringTilt, ringPan, spin, ox, oy, alt);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
    };

    const fillDot = (x: number, y: number, color: string, scale = 1) => {
      const size = dotRadius * scale * (props.uniformDots ? 1 : flat ? 1 : depth / Math.max(1, depth - (-(x - cx) * sinP + (y - cy) * sinT * cosP)));
      if (size <= 0) return;
      const [px, py] = project(x, y);
      ctx.beginPath();
      ctx.arc(px, py, size, 0, TAU);
      ctx.fillStyle = color;
      ctx.fill();
    };

    /**
     * The light is soft, so it is painted at half size on its own layer, only around the dots,
     * and blended once. Blending every stamp on the full screen canvas is what costs frames.
     */
    const paintGlow = (overlay: OverlayDots, dots: { x: number; y: number }[], scale: number, fade: number) => {
      const stamps: { x: number; y: number; size: number; alpha: number; color: string }[] = [];
      const add = (x: number, y: number, index: number, grow: number, alpha: number) => {
        const size = 1.25 * dotRadius * overlay.sizeMul * scale * grow * (flat ? 1 : depth / Math.max(1, depth - (-(x - cx) * sinP + (y - cy) * sinT * cosP)));
        if (size <= 0 || alpha <= 0.001) return;
        const [px, py] = project(x, y);
        stamps.push({ x: px, y: py, size, alpha, color: overlay.colors[rails[index].colorIndex] ?? TERTIARY });
      };
      // One stamp in three gives the same trail, because each one is far wider than the gap.
      const every = 3;
      const total = overlayTrail.length;
      for (let i = Math.max(0, (total - 1) % every); i < total; i += every) {
        const near = (i + 1) / total;
        const single = 0.09 * near * near * fade * overlayShrink;
        overlayTrail[i].forEach((dot, index) => {
          if (rails[index]) add(dot.x, dot.y, index, 0.45 + 0.55 * near, (1 - Math.pow(1 - single, every)) * rails[index].alpha);
        });
      }
      dots.forEach((dot, index) => {
        if (rails[index]) add(dot.x, dot.y, index, 1, rails[index].alpha * scale * overlayShrink);
      });
      if (!stamps.length) return;

      let left = Infinity;
      let top = Infinity;
      let right = -Infinity;
      let bottom = -Infinity;
      stamps.forEach((item) => {
        left = Math.min(left, item.x - item.size);
        top = Math.min(top, item.y - item.size);
        right = Math.max(right, item.x + item.size);
        bottom = Math.max(bottom, item.y + item.size);
      });
      left = Math.floor(left);
      top = Math.floor(top);
      const w = Math.min(2 * width, Math.ceil(right - left));
      const h = Math.min(2 * height, Math.ceil(bottom - top));
      const unit = 0.5 * dpr;
      if (!glowLayer) glowLayer = document.createElement("canvas").getContext("2d");
      if (!glowLayer) return;
      const layer = glowLayer.canvas;
      const needW = Math.ceil(w * unit);
      const needH = Math.ceil(h * unit);
      // The layer only grows, in steps, so it is not reallocated while the dots move.
      if (layer.width < needW || layer.height < needH) {
        layer.width = Math.max(layer.width, Math.ceil(needW / 256) * 256);
        layer.height = Math.max(layer.height, Math.ceil(needH / 256) * 256);
      }
      glowLayer.setTransform(unit, 0, 0, unit, 0, 0);
      glowLayer.globalAlpha = 1;
      glowLayer.clearRect(0, 0, w + 2, h + 2);
      stamps.forEach((item) => {
        glowLayer!.globalAlpha = item.alpha;
        glowLayer!.drawImage(glowSprite(item.color), item.x - left - item.size, item.y - top - item.size, 2 * item.size, 2 * item.size);
      });
      ctx.globalCompositeOperation = overlay.blendMode;
      ctx.globalAlpha = 1;
      ctx.drawImage(layer, 0, 0, w * unit, h * unit, left, top, w, h);
    };

    const dotColor = (index: number) => {
      const base = index < DOT_COLORS.length ? DOT_COLORS[index] : TERTIARY;
      let color = base;
      if (props.baseColorFade && colorFade < 1) {
        const intro = props.baseColorFade.colors[index] ?? base;
        color = colorFade <= 0 ? intro : mixHex(intro, base, colorFade);
      }
      const shifted = props.baseColorFade?.shift?.colors[index];
      if (shifted && colorShift > 0) color = colorShift >= 1 ? shifted : mixHex(color, shifted, colorShift);
      return color;
    };

    ctx.strokeStyle = props.circleColor;
    ctx.lineWidth = 0.5;
    const meridianCount = Math.round(props.meridians);
    const outerEase = easeInOutQuad(outer);
    if (outerEase > 0.005 && meridianCount <= 1) {
      ctx.globalAlpha = outerEase;
      strokeRing(cx, cy, radius);
      ctx.globalAlpha = 1;
    }

    type RingState = { phiX: number; phiY: number; vis: number; spin: number; mTilt: number; mPan: number };
    const rings: RingState[] = [];
    if (meridianCount > 1 && outerEase > 0.005) {
      const drawT = Math.max(0, Math.min(1, props.meridianDraw / 100));
      const spreadT = Math.max(0, Math.min(1, (props.meridianSpread / 360 - 0.4) / 0.6));
      const drawEase = drawT * drawT * (3 - 2 * drawT);
      const spread = spreadT * drawEase;
      const late = Math.max(0, Math.min(1, (spreadT - 0.5) / 0.5));
      const early = Math.max(0, Math.min(1, spreadT / 0.5));
      if (props.spinRings && props.uniformSpin) {
        ringSpin += 0.11 * spread * dt;
        if (lastSpinDriver !== null) ringSpin += 0.9 * (props.spinDriver - lastSpinDriver) * spread;
        lastSpinDriver = props.spinDriver;
        const settle = 1 - drawEase;
        if (settle > 0.02) {
          const snapped = Math.round(ringSpin / TAU) * TAU;
          ringSpin += (snapped - ringSpin) * Math.min(1, 5 * dt * settle);
        }
      }
      const tiltDelta = ((tilt - props.restTilt) * Math.PI) / 180;
      const panDelta = ((pan - props.restPan) * Math.PI) / 180;
      const ringAlpha = Array.from({ length: meridianCount }, () => 1);
      for (let i = 0; i < meridianCount; i += 1) {
        let phiX = 0;
        let phiY = 0;
        let vis = 1;
        let spinScale = 1;
        let spin = 0;
        if (i > 0 || props.ringDots) {
          const seed = Math.round(props.ringSeed);
          const hx = hash(2 * i + 31 * seed) * TAU;
          const hy = hash(2 * i + 1 + 31 * seed) * TAU;
          if (props.ringDots) {
            const wobble = (100 * Math.PI) / 180;
            phiX = (2 * hash(2 * i + 31 * seed) - 1) * wobble * drawEase;
            phiY = (2 * hash(2 * i + 1 + 31 * seed) - 1) * wobble * drawEase;
            vis = early;
          } else if (props.peelRings) {
            const peel = ((24 * Math.PI) / 180) * drawEase;
            const u = Math.max(0, Math.min(1, (drawEase - (0.12 + (i - 1) * (meridianCount > 2 ? 0.66 / (meridianCount - 2) : 0))) / 0.22));
            const e = u * u * (3 - 2 * u);
            phiX = peel * (1 - e) + hx * e;
            phiY = hy * e;
            vis = early;
          } else {
            const u = Math.max(0, Math.min(1, (drawT - ((i - 1) / (meridianCount - 1)) * 0.6) / 0.4));
            const e = u * u * (3 - 2 * u);
            vis = e * early;
            phiX = hx * e * late;
            phiY = hy * e * late;
          }
          spinScale = props.uniformSpin ? 1 : 1 + 0.9 * (2 * hash(9 * i + 5) - 1);
          if (props.spinRings) {
            spin = props.uniformSpin ? ringSpin : 0.15 * time * (0.85 + 0.3 * hash(11 * i + 7)) * spread * props.ringSpinScale;
          }
        }
        rings.push({
          phiX,
          phiY,
          vis,
          spin,
          mTilt: tiltRad + (spinScale - 1) * tiltDelta * spread,
          mPan: panRad + (spinScale - 1) * panDelta * spread,
        });
        ringAlpha[i] = 1;
      }

      const orbit = props.ringDots ? props.ringOrbit * Math.min(width, height) * 0.18 : 0;
      const orbitPhase = 0.07 * time;
      const ox = (index: number) => (orbit === 0 ? 0 : orbit * Math.cos((index / meridianCount) * TAU - Math.PI / 2 + orbitPhase));
      const oy = (index: number) => (orbit === 0 ? 0 : orbit * Math.sin((index / meridianCount) * TAU - Math.PI / 2 + orbitPhase));
      const mobileScale = !props.ringDots && width < 768 ? 0.7 : 1;
      if (!props.ringDots && rings[0]) {
        const ring = rings[0];
        const t = 1 - spreadT;
        ctx.globalAlpha = outerEase;
        ctx.lineWidth = (0.8 + (0.5 - 0.8) * t) * mobileScale;
        if (t >= 0.999) {
          ctx.setLineDash([]);
          ctx.lineCap = "butt";
        } else {
          ctx.lineCap = "butt";
          ctx.setLineDash([2 + 0.8 * (1 - t), Math.max(0, 4 * (1 - t) - 0.8 * (1 - t))]);
        }
        strokeMeridian(ring.phiX, ring.phiY, ring.mTilt, ring.mPan, ring.spin);
      }
      if (props.solidRings) {
        ctx.lineCap = "butt";
        ctx.setLineDash([]);
      } else {
        // Flat ends look the same at this width and cost far less to paint than round ones.
        ctx.lineCap = "butt";
        ctx.setLineDash([3.2, 2.8]);
      }
      const start = props.ringDots ? 0 : 1;
      const active = props.ringDots && props.activeRing >= 0;
      const spreadVis = Math.max(drawEase, props.ringOrbit);
      for (let i = start; i < meridianCount; i += 1) {
        const ring = rings[i];
        if (!ring || ring.vis <= 0.001) continue;
        const activeAmt = props.ringDots ? ringAlpha[i] : 1;
        const vis = props.ringDots && i > 0 ? ring.vis * spreadVis : ring.vis;
        if (vis <= 0.001) continue;
        const alpha = outerEase * vis;
        if (active) {
          if (activeAmt > 0.002) {
            ctx.setLineDash([]);
            ctx.lineCap = "butt";
            ctx.globalAlpha = alpha * activeAmt;
            ctx.lineWidth = 0.8;
            strokeMeridian(ring.phiX, ring.phiY, ring.mTilt, ring.mPan, ring.spin, ox(i), oy(i), props.ringDots);
          }
          const rest = 1 - activeAmt;
          if (rest > 0.002) {
            ctx.setLineDash([0.5, 5]);
            ctx.lineCap = "round";
            ctx.globalAlpha = alpha * rest;
            ctx.lineWidth = 0.8;
            strokeMeridian(ring.phiX, ring.phiY, ring.mTilt, ring.mPan, ring.spin, ox(i), oy(i), props.ringDots);
          }
        } else {
          ctx.globalAlpha = alpha * (0.14 + 0.86 * activeAmt);
          ctx.lineWidth = (0.8 + 0.5 * activeAmt) * mobileScale;
          strokeMeridian(ring.phiX, ring.phiY, ring.mTilt, ring.mPan, ring.spin, ox(i), oy(i), props.ringDots);
        }
      }
      ctx.setLineDash([]);
      ctx.lineCap = "butt";
      ctx.lineWidth = 0.5;
      ctx.globalAlpha = 1;
    }

    if (crown > 0) {
      const ticks = count * Math.max(1, Math.round(props.crownDensity));
      ctx.strokeStyle = props.circleColor;
      ctx.lineWidth = 0.5;
      for (let i = 0; i < ticks; i += 1) {
        const a = (i / ticks) * TAU;
        const fade = crown === 1 ? Math.max(0, Math.min(1, (crown - (i / ticks) * 0.5) / 0.5)) : 1 - Math.max(0, Math.min(1, (1 - crown - ((ticks - 1 - i) / ticks) * 0.5) / 0.5));
        if (fade <= 0) continue;
        const [x1, y1] = project(cx + radius * Math.cos(a), cy + radius * Math.sin(a));
        const [x2, y2] = project(cx + radius * (1 + 0.1 * fade) * Math.cos(a), cy + radius * (1 + 0.1 * fade) * Math.sin(a));
        ctx.globalAlpha = fade;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    const overlapEase = easeInOutQuad(overlapShow);
    const phaseEase = easeInOutQuad(phaseShow);
    const railsEase = easeInOutQuad(railsShow);
    const innerEase = easeInOutQuad(inner);
    const connectionsEase = easeInOutQuad(connections);
    const railFade = Math.max(0, 1 - overlapEase / 0.6);
    if (railsEase > 0.005 && railFade > 0) {
      ctx.strokeStyle = props.circleColor;
      ctx.lineWidth = 0.5;
      rails.forEach((rail) => {
        const alpha = railsEase * railFade * rail.alpha;
        if (alpha < 0.005) return;
        ctx.globalAlpha = alpha;
        const x1 = cx + radius * Math.cos(rail.angle);
        const y1 = cy + radius * Math.sin(rail.angle);
        const x2 = cx - radius * Math.cos(rail.angle);
        const y2 = cy - radius * Math.sin(rail.angle);
        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2;
        const [sx, sy] = project(mx + (x1 - mx) * drawAmt, my + (y1 - my) * drawAmt);
        const [ex, ey] = project(mx + (x2 - mx) * drawAmt, my + (y2 - my) * drawAmt);
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(ex, ey);
        ctx.stroke();
      });
      ctx.globalAlpha = 1;
    }

    if (innerEase > 0.005 && railFade > 0) {
      const innerRadius = radius / 2 + (radius - radius / 2) * overlapEase;
      rails.forEach((rail) => {
        const alpha = innerEase * railFade * (1 - phaseEase) * rail.alpha;
        if (alpha < 0.005) return;
        ctx.globalAlpha = alpha;
        const ix = cx + (radius / 2) * Math.cos(phase + rail.stagger + rail.angle);
        const iy = cy + (radius / 2) * Math.sin(phase + rail.stagger + rail.angle);
        strokeRing(ix + (cx - ix) * overlapEase, iy + (cy - iy) * overlapEase, innerRadius, Math.atan2(cy - iy, cx - ix));
      });
      const phaseAlpha = innerEase * railFade * phaseEase;
      if (phaseAlpha > 0.005) {
        ctx.globalAlpha = phaseAlpha;
        const ix = cx + (radius / 2) * Math.cos(-phase);
        const iy = cy + (radius / 2) * Math.sin(-phase);
        strokeRing(ix + (cx - ix) * overlapEase, iy + (cy - iy) * overlapEase, innerRadius, Math.atan2(cy - iy, cx - ix));
      }
      ctx.globalAlpha = 1;
    }

    if (connectionsEase > 0.005) {
      ctx.strokeStyle = props.circleColor;
      ctx.lineWidth = 0.5;
      ctx.globalAlpha = connectionsEase;
      strokeRing(cx, cy, (radius / 2) * (1 + 0.5 * phaseEase));
      ctx.globalAlpha = 1;
    }

    const key = `${props.overlap ? 1 : 0}-${props.phase ? 1 : 0}`;
    if (key !== morphKey) {
      prevDots = prevDots.length === rails.length ? [...prevDots] : [];
      morph = 0;
      morphKey = key;
      trail = [];
    }
    const morphEase = easeInOutQuad((morph = Math.min(1, morph + 4 * ease)));
    const dots: { x: number; y: number }[] = [];
    rails.forEach((rail) => {
      const angle = rail.angle;
      const spinAngle = props.phase ? angle : 0;
      let x: number;
      let y: number;
      if (props.overlap) {
        x = cx + radius * Math.cos(phase + rail.stagger + angle);
        y = cy + radius * Math.sin(phase + rail.stagger + angle);
      } else {
        x = cx + radius * Math.cos(phase + rail.stagger + spinAngle) * Math.cos(angle);
        y = cy + radius * Math.cos(phase + rail.stagger + spinAngle) * Math.sin(angle);
      }
      if (morph < 1 && prevDots.length === rails.length) {
        const prev = prevDots[rails.indexOf(rail)];
        if (prev) {
          x = lerp(prev.x, x, morphEase);
          y = lerp(prev.y, y, morphEase);
        }
      }
      dots.push({ x, y });
    });

    const connectionFade = connectionsEase * (1 - phaseEase);
    if (connectionsEase > 0.005 && connectionFade > 0.005) {
      rails.forEach((rail, index) => {
        const dot = dots[index];
        if (!dot) return;
        const ix = cx + (radius / 2) * Math.cos(phase + rail.angle);
        const iy = cy + (radius / 2) * Math.sin(phase + rail.angle);
        ctx.strokeStyle = props.circleColor;
        ctx.lineWidth = 0.5;
        ctx.globalAlpha = connectionFade * rail.alpha * drawAmt;
        const [x1, y1] = project(ix, iy);
        const [x2, y2] = project(dot.x, dot.y);
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      });
      ctx.globalAlpha = 1;
    }

    const innerDots = rails.map((rail) => ({
      x: cx + (radius / 2) * Math.cos(phase + rail.angle),
      y: cy + (radius / 2) * Math.sin(phase + rail.angle),
    }));
    const trailLen = Math.round(trailSize);
    if (trailLen > 0) {
      trail.push(dots.map((dot) => ({ ...dot })));
      if (trail.length > trailLen) trail = trail.slice(trail.length - trailLen);
    } else {
      trail = [];
    }
    if (connectionsEase > 0.005 && connectionFade > 0.005 && trailLen > 0) {
      innerTrail.push(innerDots.map((dot) => ({ ...dot })));
      if (innerTrail.length > trailLen) innerTrail = innerTrail.slice(innerTrail.length - trailLen);
    } else if (!props.showConnections) {
      innerTrail = [];
    }

    const paintHero = (captionPass: 0 | 1) => {
      if (!props.heroText || !fontsReady || !headingLayout) return;
      const appear = props.staticText ? 999 : headingStart < 0 ? 0 : time - headingStart;
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.textBaseline = "alphabetic";
      ctx.textAlign = "left";
      const scale = lerp(1.2, 1, easeOutExpo(clamp01(appear / 0.8)));
      ctx.font = captionPass === 0 ? headingLayout.headingFont : headingLayout.captionFont;
      headingLayout.glyphs.forEach((glyph) => {
        if (glyph.block !== captionPass) return;
        const count = glyph.block === 0 ? headingLayout!.headingCount : headingLayout!.captionCount;
        const localAppear = appear - 0.4 * (glyph.block === 1 ? 1 : 0);
        const { opacity, color } = glyphPaint(glyph, count, localAppear, textFade);
        if (opacity <= 0.001) return;
        ctx.fillStyle = color;
        ctx.globalAlpha = opacity;
        if (glyph.block === 0 && scale !== 1) {
          ctx.save();
          ctx.translate(headingLayout!.headingCenter.x, headingLayout!.headingCenter.y);
          ctx.scale(scale, scale);
          ctx.translate(-headingLayout!.headingCenter.x, -headingLayout!.headingCenter.y);
          ctx.fillText(glyph.ch, glyph.x, glyph.baseline);
          ctx.restore();
        } else {
          ctx.fillText(glyph.ch, glyph.x, glyph.baseline);
        }
      });
      ctx.globalAlpha = 1;
      ctx.restore();
    };

    if (props.heroText && fontsReady) {
      if (headingStart < 0) headingStart = time;
      const main = document.querySelector("main");
      const maxW = main ? main.clientWidth - 80 : Math.min(width - 80, 1000);
      const textW = width < 768 ? 1.1 * maxW : 0.9 * maxW;
      const nextKey = `${width}x${height}|${props.heroText.heading}|${props.heroText.caption}`;
      if (headingKey !== nextKey) {
        const glyphs: Glyph[] = [];
        const headingSize = width < 768 ? 36 : 60;
        const headingLine = width < 768 ? 40 : 60;
        const headingFont = `400 ${headingSize}px "Newsreader", serif`;
        const heading = layoutBlock(ctx, width, height, props.heroText.heading, headingFont, 0, textW, headingLine, 0.78 * headingSize, "center", 0, glyphs, 40, width < 768 ? -0.05 * height : 0);
        const headingCount = glyphs.length;
        if (props.heroText.caption) {
          const captionSize = width < 768 ? 12 : 14;
          const captionLine = width < 768 ? 16 : 20;
          layoutBlock(
            ctx,
            width,
            height,
            props.heroText.caption.toUpperCase(),
            `400 ${captionSize}px "Hanken Grotesk", sans-serif`,
            0.05 * captionSize,
            Math.min(textW, width * (width < 768 ? 0.68 : 0.75)),
            captionLine,
            0.78 * captionSize,
            "bottom",
            1,
            glyphs,
            width < 768 ? 150 : 108,
          );
        }
        const headingOrder = shuffle(headingCount);
        const captionOrder = shuffle(glyphs.length - headingCount);
        let hi = 0;
        let ci = 0;
        glyphs.forEach((glyph) => {
          glyph.orderIndex = glyph.block === 0 ? headingOrder[hi++] : captionOrder[ci++];
        });
        headingLayout = {
          glyphs,
          headingFont,
          captionFont: `400 ${width < 768 ? 12 : 14}px "Hanken Grotesk", sans-serif`,
          headingCount,
          captionCount: glyphs.length - headingCount,
          headingCenter: { x: width / 2, y: heading.topY + heading.blockH / 2 },
        };
        headingKey = nextKey;
      }
      paintHero(0);
    } else if (!props.heroText) {
      headingStart = -1;
      headingLayout = null;
      headingKey = "";
    }

    if (props.scrollText && fontsReady) {
      const section = document.querySelector(props.scrollText.selector);
      const nextKey = `${width}x${height}|${props.scrollText.sentences.join("|")}`;
      if (sentenceKey !== nextKey) {
        const main = document.querySelector("main");
        const maxW = main ? main.clientWidth - 80 : Math.min(width - 80, 1000);
        const last = props.scrollText.sentences.length - 1;
        sentences = props.scrollText.sentences.map((sentence, index) => {
          const glyphs: Glyph[] = [];
          const size = width < 768 ? 36 : 60;
          const font = `400 ${size}px "Newsreader", serif`;
          const max = index === last ? Math.min(maxW, 0.62 * width, 820) : Math.min(maxW, 0.55 * width, 720);
          const layout = layoutBlock(ctx, width, height, sentence, font, 0, max, width < 768 ? 40 : 60, 0.78 * size, "center", 0, glyphs);
          const order = shuffle(glyphs.length);
          glyphs.forEach((glyph, glyphIndex) => {
            glyph.orderIndex = order[glyphIndex];
          });
          return {
            glyphs,
            font,
            count: glyphs.length,
            center: { x: width / 2, y: layout.topY + layout.blockH / 2 },
          };
        });
        sentenceAppear = sentences.map((_, index) => sentenceAppear[index] ?? 0);
        sentenceScale = sentences.map((_, index) => sentenceScale[index] ?? 0);
        sentenceKey = nextKey;
      }
      if (section) {
        const rect = section.getBoundingClientRect();
        const span = rect.height - window.innerHeight;
        const progress = span > 0 ? Math.min(-rect.top / span, 1) : 0;
        const sectionH = -40 + (sentences.length - 1) * 164 + 120 + 28;
        const ranges = sentences.map((_, index) => {
          const start = -40 + 164 * index;
          return { inn: start / sectionH, out: (start + 120) / sectionH };
        });
        const dtText = sentenceLast < 0 ? 0 : Math.min(0.05, time - sentenceLast);
        sentences.forEach((sentence, index) => {
          const active = progress >= ranges[index].inn && progress < ranges[index].out;
          if (props.staticText) {
            sentenceAppear[index] = active ? 0.5 : 0;
            sentenceScale[index] = 0.8;
          } else {
            sentenceAppear[index] = Math.max(0, Math.min(0.5, sentenceAppear[index] + (active ? dtText : -dtText)));
            if (active) sentenceScale[index] = Math.min(0.8, sentenceScale[index] + dtText);
            else if (sentenceAppear[index] <= 0) sentenceScale[index] = 0;
          }
          if (sentenceAppear[index] <= 0) return;
          ctx.save();
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.textBaseline = "alphabetic";
          ctx.textAlign = "left";
          ctx.font = sentence.font;
          const scale = lerp(1.2, 1, easeOutExpo(clamp01(sentenceScale[index] / 0.8)));
          sentence.glyphs.forEach((glyph) => {
            const { opacity, color } = glyphPaint(glyph, sentence.count, sentenceAppear[index], 0);
            if (opacity <= 0.001) return;
            ctx.fillStyle = color;
            ctx.globalAlpha = opacity;
            if (scale !== 1) {
              ctx.save();
              ctx.translate(sentence.center.x, sentence.center.y);
              ctx.scale(scale, scale);
              ctx.translate(-sentence.center.x, -sentence.center.y);
              ctx.fillText(glyph.ch, glyph.x, glyph.baseline);
              ctx.restore();
            } else {
              ctx.fillText(glyph.ch, glyph.x, glyph.baseline);
            }
          });
          ctx.restore();
        });
      }
      sentenceLast = time;
    }

    const overlay = props.overlayDots;
    const overlayProgress = overlay ? Math.min(1, scrollY / (height * Math.max(0.01, overlay.fadeVh))) : 0;
    const overlayFade = 1 - overlayProgress * overlayProgress * (3 - 2 * overlayProgress);
    const overlayMin = overlay ? overlay.minShrink : 0;
    const overlayScale = overlayMin + (1 - overlayMin) * overlayFade;
    // While the glow is visible, hide the solid core so the light stays even.
    const coreTrail = overlay ? 1 - overlayFade * overlayShrink : 1;

    ctx.globalCompositeOperation = props.dotBlendMode;
    if (coreTrail > 0.004 && trailLen > 0 && trail.length > 1) {
      for (let i = 0; i < trail.length - 1; i += 1) {
        const alpha = 0.9 * Math.pow(1 - (trail.length - 1 - i) / trail.length, 2);
        trail[i].forEach((dot, index) => {
          if (!rails[index]) return;
          ctx.globalAlpha = alpha * coreTrail * rails[index].alpha;
          fillDot(dot.x, dot.y, dotColor(rails[index].colorIndex), dotScale);
        });
      }
      ctx.globalAlpha = 1;
    }
    if (connectionsEase > 0.005 && innerTrail.length > 1) {
      for (let i = 0; i < innerTrail.length - 1; i += 1) {
        const alpha = 0.9 * Math.pow(1 - (innerTrail.length - 1 - i) / innerTrail.length, 2);
        innerTrail[i].forEach((dot, index) => {
          if (!rails[index]) return;
          ctx.globalAlpha = alpha * rails[index].alpha * connectionFade;
          fillDot(dot.x, dot.y, props.circleColor, 0.5);
        });
      }
      ctx.globalAlpha = 1;
    }
    if (!props.ringDots && coreTrail > 0.004) {
      dots.forEach((dot, index) => {
        if (!rails[index]) return;
        ctx.globalAlpha = rails[index].alpha * coreTrail;
        fillDot(dot.x, dot.y, dotColor(rails[index].colorIndex), dotScale);
      });
    }
    if (connectionsEase > 0.005 && connectionFade > 0.005) {
      innerDots.forEach((dot, index) => {
        if (!rails[index]) return;
        ctx.globalAlpha = rails[index].alpha * connectionFade;
        fillDot(dot.x, dot.y, props.circleColor, 0.5);
      });
    }

    overlayShrink += ((count <= 2 ? 1 : 0) - overlayShrink) * Math.min(1, 6 * ease);
    if (overlay && dots.length && overlayShrink > 0.002) {
      const frames = Math.round(overlay.trailFrames * overlayFade);
      if (frames > 0) {
        // Sample at a fixed 60 per second, so the trail has the same length on every screen.
        const from = overlayPrev.length === dots.length ? overlayPrev : dots;
        overlayClock += dt * 60;
        const steps = Math.min(6, Math.floor(overlayClock));
        overlayClock -= Math.floor(overlayClock);
        for (let step = 1; step <= steps; step += 1) {
          overlayTrail.push(
            dots.map((dot, index) => ({
              x: lerp(from[index].x, dot.x, step / steps),
              y: lerp(from[index].y, dot.y, step / steps),
            })),
          );
        }
        if (steps > 0) overlayPrev = dots.map((dot) => ({ ...dot }));
        if (overlayTrail.length > frames) overlayTrail = overlayTrail.slice(overlayTrail.length - frames);
      } else {
        overlayTrail = [];
        overlayPrev = [];
      }
      paintGlow(overlay, dots, overlayScale, overlayFade);
      ctx.globalAlpha = 1;
    } else {
      overlayTrail = [];
      overlayPrev = [];
    }

    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
    prevDots = dots;
    paintHero(1);
  };

  frame = requestAnimationFrame(draw);
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    document.removeEventListener("visibilitychange", onReturn);
  };
}

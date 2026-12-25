const BRAND = "#d8583b";
/** How dark the text of the About page is before the scroll reaches it. */
const SCRUB_GREY = 0.28;

export type FadeMode = "intro" | "reveal" | "scrub";

export type FadeOptions = {
  mode?: FadeMode;
  colorFlash?: boolean;
  unrevealedOpacity?: number;
  display?: "inline" | "inline-block";
  bandBottom?: number;
  staggerSpread?: number;
  charDuration?: number;
  scrubStart?: number;
  scrubEnd?: number;
};

export type FadeHandle = {
  kill: () => void;
};

function charsOf(root: HTMLElement) {
  return Array.from(root.querySelectorAll<HTMLElement>("[data-fade-char]"));
}

export function writeFadeMarkup(
  root: HTMLElement,
  text: string,
  unrevealedOpacity: number,
  display: "inline" | "inline-block",
) {
  const fragment = document.createDocumentFragment();
  for (const word of text.split(/([ \t\n]+)/)) {
    if (!word) continue;
    if (/^[ \t\n]+$/.test(word)) {
      fragment.appendChild(document.createTextNode(word));
      continue;
    }
    const wrap = document.createElement("span");
    wrap.className = "inline-block whitespace-nowrap";
    for (const ch of word) {
      const span = document.createElement("span");
      span.dataset.fadeChar = "true";
      span.style.opacity = String(unrevealedOpacity);
      span.style.display = display;
      span.style.color = "inherit";
      span.textContent = ch;
      wrap.appendChild(span);
    }
    fragment.appendChild(wrap);
  }
  root.replaceChildren(fragment);
  root.dataset.fadeText = text;
}

export function hydrateFadeMarkup(root: HTMLElement, unrevealedOpacity: number, display: "inline" | "inline-block") {
  if (root.querySelector("[data-fade-char]")) return;
  const words = Array.from(root.querySelectorAll<HTMLElement>(":scope span.inline-block.whitespace-nowrap"));
  if (words.length === 0) {
    writeFadeMarkup(root, root.textContent ?? "", unrevealedOpacity, display);
    return;
  }
  for (const word of words) {
    const text = word.textContent ?? "";
    word.replaceChildren();
    for (const ch of text) {
      const span = document.createElement("span");
      span.dataset.fadeChar = "true";
      span.style.opacity = String(unrevealedOpacity);
      span.style.display = display;
      span.style.color = "inherit";
      span.textContent = ch;
      word.appendChild(span);
    }
  }
  root.dataset.fadeText = root.textContent ?? "";
}

function setChar(el: HTMLElement, opacity: number, color?: string) {
  el.style.opacity = String(opacity);
  if (color) el.style.color = color;
  else el.style.color = "";
}

export function bindFade(root: HTMLElement, options: FadeOptions = {}): FadeHandle {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const chars = charsOf(root);
  const unrevealed = options.unrevealedOpacity ?? 0;
  const flash = options.colorFlash ?? true;
  const spread = options.staggerSpread ?? 0.325;
  const duration = options.charDuration ?? 0.175;
  const band = options.bandBottom ?? 0.75;
  const mode = options.mode ?? "reveal";

  if (reduce) {
    chars.forEach((el) => setChar(el, 1, mode === "scrub" ? "#070a14" : undefined));
    root.dataset.fadeRevealed = "true";
    return { kill: () => undefined };
  }

  let frame = 0;
  let playing = false;
  let raf = 0;
  let start = 0;
  let order = [...chars];
  let direction: 1 | -1 = 1;

  const paint = (progress: number) => {
    const count = Math.max(order.length, 1);
    const each = spread / count;
    order.forEach((el, index) => {
      const local = Math.min(1, Math.max(0, (progress - index * each) / Math.max(duration, 0.001)));
      const eased = local <= 0 ? 0 : local >= 1 ? 1 : 1 - (1 - local) * (1 - local);
      const opacity = unrevealed + (1 - unrevealed) * eased;
      if (flash && eased > 0 && eased < 1) setChar(el, opacity, BRAND);
      else setChar(el, opacity);
    });
  };

  const stopRaf = () => {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  };

  const run = (nextDirection: 1 | -1) => {
    direction = nextDirection;
    order = [...charsOf(root)].sort(() => Math.random() - 0.5);
    start = performance.now();
    stopRaf();
    const tick = (now: number) => {
      const total = spread + duration;
      const raw = Math.min(1, (now - start) / 1000 / Math.max(total, 0.001));
      const progress = direction === 1 ? raw * total : (1 - raw) * total;
      paint(progress);
      if (raw < 1) raf = requestAnimationFrame(tick);
      else {
        raf = 0;
        if (direction === 1) {
          charsOf(root).forEach((el) => setChar(el, 1));
          root.dataset.fadeRevealed = "true";
        } else {
          charsOf(root).forEach((el) => setChar(el, unrevealed));
          root.dataset.fadeRevealed = "false";
        }
      }
    };
    raf = requestAnimationFrame(tick);
  };

  const play = () => {
    if (playing) return;
    playing = true;
    run(1);
  };
  const reverse = () => {
    if (!playing) return;
    playing = false;
    run(-1);
  };

  if (mode === "scrub") {
    // Reading line: each letter goes from grey to black as the paragraph reaches it.
    const startAt = options.scrubStart ?? 0.62;
    const endAt = options.scrubEnd ?? 0.55;
    const letters = charsOf(root);
    const width = 0.12;
    const drawn = letters.map(() => -1);
    letters.forEach((el) => setChar(el, 1));
    const update = () => {
      frame = 0;
      const rect = root.getBoundingClientRect();
      // The first paragraph is already high on the page, so it starts with the first scroll.
      const startPx = Math.min(window.innerHeight * startAt, rect.top + window.scrollY);
      const endPx = Math.min(startPx - 120, window.innerHeight * endAt - rect.height);
      const progress = Math.min(1, Math.max(0, (startPx - rect.top) / (startPx - endPx)));
      letters.forEach((el, index) => {
        const at = (index / letters.length) * (1 - width);
        const ink = Math.round((SCRUB_GREY + (1 - SCRUB_GREY) * Math.min(1, Math.max(0, (progress - at) / width))) * 100) / 100;
        if (ink === drawn[index]) return;
        drawn[index] = ink;
        el.style.color = `rgb(7 10 20 / ${ink})`;
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("pageshow", schedule);
    update();
    return {
      kill: () => {
        cancelAnimationFrame(frame);
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
        window.removeEventListener("pageshow", schedule);
      },
    };
  }

  if (mode === "intro") {
    const outer = requestAnimationFrame(() => {
      frame = requestAnimationFrame(play);
    });
    return {
      kill: () => {
        cancelAnimationFrame(outer);
        cancelAnimationFrame(frame);
        stopRaf();
      },
    };
  }

  const check = () => {
    frame = 0;
    if (root.getBoundingClientRect().top <= window.innerHeight * band) play();
    else reverse();
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(check);
  };
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("pageshow", schedule);
  schedule();
  return {
    kill: () => {
      cancelAnimationFrame(frame);
      stopRaf();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("pageshow", schedule);
    },
  };
}

export function isBodyFade(root: HTMLElement) {
  const cls = root.className?.toString() ?? "";
  return root.tagName === "P" && (cls.includes("font-sans") || cls.includes("text-lg") || cls.includes("text-sm"));
}

export function isAboutScrub(root: HTMLElement) {
  const cls = root.className?.toString() ?? "";
  return root.tagName === "P" && cls.includes("text-foreground-primary/40") && cls.includes("text-4xl");
}

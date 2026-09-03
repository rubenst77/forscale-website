type Bezier = [number, number, number, number];

export const ease = {
  out: [0.22, 1, 0.36, 1] as Bezier,
  inOut: [0.65, 0, 0.35, 1] as Bezier,
  soft: [0.4, 0, 0.2, 1] as Bezier,
};

export const dur = {
  fast: 0.4,
  base: 0.7,
  slow: 1.1,
} as const;

export type EaseKey = keyof typeof ease;

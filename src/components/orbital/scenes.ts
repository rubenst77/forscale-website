export type OrbitalScene = {
  numRails: number;
  showOuter: boolean;
  showInner: boolean;
  showRails: boolean;
  phase: boolean;
  overlap: boolean;
  tilt: number;
  rotation: number;
  pan: number;
  draw: number;
  showConnections: boolean;
  showCrown: boolean;
  crownDensity: number;
  meridians: number;
  meridianSpread: number;
  meridianDraw: number;
  dotSize: number;
  dotScale: number;
  dotStagger: number;
  speed: number;
  trailSize: number;
  circleSize: number;
  xOffset: number;
  yOffset: number;
  isAbove: boolean;
};

export const INTRO_SCENE: OrbitalScene = {
  numRails: 2,
  showOuter: true,
  showInner: true,
  showRails: true,
  phase: false,
  overlap: true,
  tilt: 0,
  rotation: 0,
  pan: 0,
  draw: 100,
  showConnections: false,
  showCrown: false,
  crownDensity: 160,
  meridians: 8,
  meridianSpread: 360,
  meridianDraw: 0,
  dotSize: 24,
  dotScale: 1,
  dotStagger: 0,
  speed: 100,
  trailSize: 20,
  circleSize: 60,
  xOffset: 0,
  yOffset: 0,
  isAbove: true,
};

export const HOME_SCENES: OrbitalScene[] = [
  {
    numRails: 2,
    showOuter: true,
    showInner: true,
    showRails: true,
    phase: false,
    overlap: true,
    tilt: 85,
    rotation: 0,
    pan: 0,
    draw: 0,
    showConnections: false,
    showCrown: false,
    crownDensity: 160,
    meridians: 8,
    meridianSpread: 360,
    meridianDraw: 100,
    dotSize: 24,
    dotScale: 1,
    dotStagger: 0,
    speed: 15,
    trailSize: 20,
    circleSize: 60,
    xOffset: 0,
    yOffset: 0,
    isAbove: true,
  },
  {
    numRails: 2,
    showOuter: true,
    showInner: true,
    showRails: true,
    phase: false,
    overlap: false,
    tilt: 0,
    rotation: 90,
    pan: 0,
    draw: 100,
    showConnections: true,
    showCrown: false,
    crownDensity: 20,
    meridians: 8,
    meridianSpread: 0,
    meridianDraw: 100,
    dotSize: 20,
    dotScale: 0.5,
    dotStagger: 0,
    speed: 24,
    trailSize: 0,
    circleSize: 40,
    xOffset: 0,
    yOffset: 0,
    isAbove: false,
  },
  {
    numRails: 20,
    showOuter: true,
    showInner: false,
    showRails: true,
    phase: true,
    overlap: false,
    tilt: 0,
    rotation: 0,
    pan: 0,
    draw: 100,
    showConnections: true,
    showCrown: true,
    crownDensity: 20,
    meridians: 0,
    meridianSpread: 0,
    meridianDraw: 100,
    dotSize: 20,
    dotScale: 1,
    dotStagger: 0,
    speed: 6,
    trailSize: 0,
    circleSize: 60,
    xOffset: 0.3,
    yOffset: 0,
    isAbove: false,
  },
  {
    numRails: 6,
    showOuter: false,
    showInner: true,
    showRails: false,
    phase: false,
    overlap: false,
    tilt: 0,
    rotation: 0,
    pan: 0,
    draw: 100,
    showConnections: false,
    showCrown: false,
    crownDensity: 20,
    meridians: 0,
    meridianSpread: 0,
    meridianDraw: 100,
    dotSize: 20,
    dotScale: 1,
    dotStagger: -120,
    speed: 6,
    trailSize: 0,
    circleSize: 50,
    xOffset: -0.25,
    yOffset: 0,
    isAbove: false,
  },
  {
    numRails: 10,
    showOuter: true,
    showInner: true,
    showRails: true,
    phase: false,
    overlap: true,
    tilt: 0,
    rotation: 0,
    pan: 0,
    draw: 100,
    showConnections: true,
    showCrown: true,
    crownDensity: 20,
    meridians: 0,
    meridianSpread: 0,
    meridianDraw: 100,
    dotSize: 6,
    dotScale: 1,
    dotStagger: 0,
    speed: 10,
    trailSize: 0,
    circleSize: 40,
    xOffset: 0,
    yOffset: 0,
    isAbove: false,
  },
  {
    numRails: 0,
    showOuter: false,
    showInner: true,
    showRails: false,
    phase: false,
    overlap: false,
    tilt: 0,
    rotation: 0,
    pan: 0,
    draw: 0,
    showConnections: false,
    showCrown: false,
    crownDensity: 20,
    meridians: 0,
    meridianSpread: 0,
    meridianDraw: 0,
    dotSize: 0,
    dotScale: 1,
    dotStagger: 0,
    speed: 0,
    trailSize: 0,
    circleSize: 0,
    xOffset: 0,
    yOffset: 0,
    isAbove: false,
  },
];

export const MENU_SCENE: OrbitalScene = {
  numRails: 2,
  showOuter: true,
  showInner: true,
  showRails: true,
  phase: false,
  overlap: false,
  tilt: 0,
  rotation: 90,
  pan: 0,
  draw: 100,
  showConnections: true,
  showCrown: false,
  crownDensity: 20,
  meridians: 8,
  meridianSpread: 0,
  meridianDraw: 100,
  dotSize: 20,
  dotScale: 1,
  dotStagger: 0,
  speed: 24,
  trailSize: 0,
  circleSize: 56,
  xOffset: 0,
  yOffset: 0,
  isAbove: false,
};

export const NUMERIC_KEYS = [
  "tilt",
  "rotation",
  "pan",
  "draw",
  "dotSize",
  "dotScale",
  "speed",
  "trailSize",
  "circleSize",
  "numRails",
  "xOffset",
  "crownDensity",
  "meridians",
  "meridianSpread",
  "meridianDraw",
  "yOffset",
] as const;

export const FLAG_KEYS = [
  "showOuter",
  "showInner",
  "showRails",
  "phase",
  "overlap",
  "showConnections",
  "showCrown",
] as const;

export function cloneScene(scene: OrbitalScene): OrbitalScene {
  return { ...scene };
}

export function responsiveScene(scene: OrbitalScene, width: number): OrbitalScene {
  const mobile = width < 768;
  const next = cloneScene(scene);
  next.xOffset = scene.xOffset * width * (mobile && scene.xOffset > 0 ? 1.7 : 1);
  if (mobile && (scene === HOME_SCENES[1] || scene.circleSize === 40 && scene.rotation === 90)) {
    next.circleSize = scene.circleSize * 1.45;
  }
  if (mobile && scene.circleSize >= 50 && scene.numRails >= 6) {
    next.dotSize = scene.dotSize * 0.8;
  }
  return next;
}

"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { isHomePath } from "@/lib/i18n";
import { startOrbitalEngine, type EngineProps } from "@/components/orbital/engine";
import {
  cloneScene,
  FLAG_KEYS,
  HOME_SCENES,
  INTRO_SCENE,
  MENU_SCENE,
  NUMERIC_KEYS,
  type OrbitalScene,
} from "@/components/orbital/scenes";

gsap.registerPlugin(ScrollTrigger);

function applyResponsive(scene: OrbitalScene, width: number) {
  const next = cloneScene(scene);
  const mobile = width < 768;
  next.xOffset = scene.xOffset * width * (mobile && scene.xOffset > 0 ? 1.7 : 1);
  if (mobile && scene.rotation === 90 && scene.circleSize <= 40) next.circleSize = scene.circleSize * 1.45;
  if (mobile && scene.circleSize >= 50 && scene.numRails >= 6) next.dotSize = scene.dotSize * 0.8;
  return next;
}

function pickNumeric(scene: OrbitalScene) {
  const next: Record<string, number> = {};
  NUMERIC_KEYS.forEach((key) => {
    next[key] = scene[key];
  });
  return next;
}

function applyFlags(target: OrbitalScene, scene: OrbitalScene, snapRails = false) {
  FLAG_KEYS.forEach((key) => {
    scene[key] = target[key];
  });
  scene.dotStagger = target.dotStagger;
  scene.isAbove = target.isAbove;
  if (snapRails) scene.numRails = target.numRails;
}

function toEngine(scene: OrbitalScene, extras: Partial<EngineProps>): EngineProps {
  return {
    numRails: scene.numRails,
    circleSize: scene.circleSize,
    railSpacing: 0,
    xOffset: scene.xOffset,
    clampXOffset: true,
    speed: scene.speed,
    dotSize: scene.dotSize,
    uniformDots: false,
    dotScale: scene.dotScale,
    dotStagger: scene.dotStagger,
    trailSize: scene.trailSize,
    draw: scene.draw,
    tilt: scene.tilt,
    rotation: scene.rotation,
    pan: scene.pan,
    restTilt: 85,
    restPan: 0,
    yOffset: scene.yOffset,
    showOuter: scene.showOuter,
    showInner: scene.showInner,
    showRails: scene.showRails,
    phase: scene.phase,
    overlap: scene.overlap,
    showConnections: scene.showConnections,
    showCrown: scene.showCrown,
    crownDensity: scene.crownDensity,
    meridians: scene.meridians,
    meridianSpread: scene.meridianSpread,
    meridianDraw: scene.meridianDraw,
    showIntersections: false,
    spinRings: true,
    uniformSpin: false,
    ringSpinScale: 0.1,
    peelRings: false,
    ringSeed: 0,
    ringDots: false,
    solidRings: false,
    ringOrbit: 0,
    activeRing: -1,
    spinDriver: 0,
    flatHalo: 0,
    circleColor: "#cdbcae",
    background: null,
    heroText: null,
    scrollText: null,
    staticText: false,
    dotBlendMode: "darken",
    overlayDots: null,
    baseColorFade: null,
    snap: 0,
    ...extras,
  };
}

/** The figure of the home page and of the menu. It also draws the two sentences of the opening. */
export function OrbitalCanvas({ heading, sentence }: { heading: string; sentence: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pathname = usePathname();
  const isHome = isHomePath(pathname);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isAbove, setIsAbove] = useState(isHome);
  const sceneRef = useRef<OrbitalScene>(cloneScene(isHome ? INTRO_SCENE : HOME_SCENES[0]));
  const propsRef = useRef<EngineProps | null>(toEngine(cloneScene(isHome ? INTRO_SCENE : HOME_SCENES[0]), {}));
  const introTween = useRef<gsap.core.Tween | null>(null);
  const menuTween = useRef<gsap.core.Tween | null>(null);
  const introDone = useRef(!isHome);
  const restReady = useRef(false);
  const mouseTween = useRef<gsap.core.Tween | null>(null);
  const parallax = useRef({ tilt: 85, pan: 0 });
  const sceneBeforeMenu = useRef<OrbitalScene | null>(null);
  const snapKey = useRef(0);

  useEffect(() => {
    const onToggle = (event: Event) => {
      const detail = (event as CustomEvent<{ open: boolean }>).detail;
      setMenuOpen(Boolean(detail?.open));
    };
    window.addEventListener("nav:toggle", onToggle);
    return () => window.removeEventListener("nav:toggle", onToggle);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    return startOrbitalEngine(canvas, () => propsRef.current);
  }, []);

  useEffect(() => {
    let frame = 0;
    let above: boolean | null = null;
    const staticText = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isHome && !menuOpen) {
      // The canvas is hidden on the other pages. Stop drawing once it has faded out.
      const timer = window.setTimeout(() => {
        propsRef.current = null;
      }, 450);
      return () => window.clearTimeout(timer);
    }
    const tick = () => {
      const scene = sceneRef.current;
      if (isHome && !menuOpen && introDone.current && !introTween.current && window.scrollY === 0) {
        // Back at the top, always show the exact opening scene.
        Object.assign(scene, applyResponsive(HOME_SCENES[0], window.innerWidth));
      }
      const homeRest = isHome && !menuOpen && restReady.current && window.scrollY === 0;
      propsRef.current = toEngine(scene, {
        tilt: homeRest ? parallax.current.tilt : scene.tilt,
        pan: homeRest ? parallax.current.pan : scene.pan,
        clampXOffset: !menuOpen,
        dotBlendMode: menuOpen ? "source-over" : "darken",
        circleColor: menuOpen ? "rgba(205, 188, 174, 0.15)" : "#cdbcae",
        background: isHome && !menuOpen ? "#fdf7f0" : null,
        heroText: isHome && !menuOpen ? { heading, caption: "" } : null,
        scrollText: isHome && !menuOpen ? { sentences: [sentence], selector: "#what-we-do" } : null,
        staticText,
        snap: snapKey.current,
        overlayDots:
          isHome && !menuOpen
            ? {
                colors: ["#8FA9DE", "#F4A28B"],
                blendMode: "darken",
                sizeMul: 2.7,
                trailFrames: 100,
                fadeVh: 0.6,
                minShrink: 1,
              }
            : null,
        baseColorFade:
          isHome && !menuOpen
            ? {
                colors: ["#5C7FC4", "#D8583B"],
                fadeVh: 0.6,
                shift: { selector: "#model", colors: [null, "#f4a28b", "#d8583b"] },
              }
            : null,
      });
      const nextAbove = isHome && scene.isAbove && !menuOpen;
      if (nextAbove !== above) {
        above = nextAbove;
        setIsAbove(nextAbove);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isHome, menuOpen, heading, sentence]);

  useEffect(() => {
    if (!isHome) {
      introDone.current = true;
      restReady.current = false;
      return;
    }
    const width = window.innerWidth;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || window.scrollY !== 0) {
      Object.assign(sceneRef.current, applyResponsive(HOME_SCENES[0], width));
      introDone.current = true;
      restReady.current = window.scrollY === 0;
      return;
    }
    Object.assign(sceneRef.current, applyResponsive(INTRO_SCENE, width));
    const from = pickNumeric(sceneRef.current);
    const target = applyResponsive(HOME_SCENES[0], width);
    introTween.current?.kill();
    introTween.current = gsap.to(from, {
      ...pickNumeric(target),
      duration: 2.4,
      ease: "power3.out",
      onUpdate: () => {
        Object.assign(sceneRef.current, from, { numRails: Math.round(from.numRails) });
      },
      onComplete: () => {
        Object.assign(sceneRef.current, target);
        introTween.current = null;
        introDone.current = true;
        restReady.current = true;
      },
    });
    const onScroll = () => {
      if (window.scrollY === 0) return;
      if (!introTween.current) {
        window.removeEventListener("scroll", onScroll);
        return;
      }
      introTween.current.kill();
      introTween.current = null;
      Object.assign(sceneRef.current, applyResponsive(HOME_SCENES[0], window.innerWidth));
      introDone.current = true;
      restReady.current = false;
      window.removeEventListener("scroll", onScroll);
      ScrollTrigger.refresh();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      introTween.current?.kill();
      window.removeEventListener("scroll", onScroll);
    };
  }, [isHome]);

  useEffect(() => {
    if (!isHome) return;
    const width = window.innerWidth;
    const triggers: ScrollTrigger[] = [];
    const tweens: gsap.core.Tween[] = [];
    const mainTriggers: ScrollTrigger[] = [];
    const ranges = [
      { selector: "#what-we-do", start: "top 70%", end: "top 40%", from: 0, to: 1, scrub: true as boolean | number, snapNumRails: false, leadXOffset: false },
      { selector: "#model", start: "top 75%", end: "top center", from: 1, to: 2, scrub: true as boolean | number, snapNumRails: false, leadXOffset: false },
      { selector: "#partners", start: "top 70%", end: "top 40%", from: 2, to: 3, scrub: 1.2, snapNumRails: true, leadXOffset: true },
      { selector: "#articles", start: "top 60%", end: "top 20%", from: 3, to: 5, scrub: true as boolean | number, snapNumRails: false, leadXOffset: false },
    ];

    ranges.forEach((range, rangeIndex) => {
      // Smoothed scrubs keep running after a fast scroll. Ignore them once another scene has taken over.
      const isStale = () => {
        if (typeof range.scrub !== "number") return false;
        const own = mainTriggers[rangeIndex];
        const previous = mainTriggers[rangeIndex - 1];
        const next = mainTriggers[rangeIndex + 1];
        return Boolean((own && previous && own.progress === 0 && previous.progress < 1) || (next && next.progress > 0));
      };
      const fromScene = applyResponsive(HOME_SCENES[range.from], width);
      const toScene = applyResponsive(HOME_SCENES[range.to], width);
      const numeric = pickNumeric(fromScene);
      const tween = gsap.fromTo(
        numeric,
        pickNumeric(fromScene),
        {
          ...pickNumeric(toScene),
          ease: "power1.inOut",
          immediateRender: false,
          scrollTrigger: {
            trigger: range.selector,
            start: range.start,
            end: range.end,
            scrub: range.scrub,
            onEnter: () => {
              if (range.from === 0) restReady.current = false;
              applyFlags(toScene, sceneRef.current, range.snapNumRails);
            },
            onUpdate: (self) => {
              if (self.progress > 0) applyFlags(toScene, sceneRef.current, range.snapNumRails);
            },
            onLeaveBack: () => {
              if (range.from === 0) {
                restReady.current = true;
                parallax.current.tilt = 85;
                parallax.current.pan = 0;
              }
              applyFlags(fromScene, sceneRef.current, range.snapNumRails);
            },
          },
          onUpdate: () => {
            if (menuOpen || introTween.current || isStale()) return;
            Object.assign(sceneRef.current, numeric, {
              numRails: range.snapNumRails ? sceneRef.current.numRails : Math.round(numeric.numRails),
              ...(range.leadXOffset ? { xOffset: sceneRef.current.xOffset } : {}),
            });
          },
        },
      );
      tweens.push(tween);
      if (tween.scrollTrigger) {
        triggers.push(tween.scrollTrigger);
        mainTriggers[rangeIndex] = tween.scrollTrigger;
      }

      if (range.leadXOffset) {
        const lead = { xOffset: fromScene.xOffset };
        const leadTween = gsap.fromTo(
          lead,
          { xOffset: fromScene.xOffset },
          {
            xOffset: toScene.xOffset,
            ease: "power1.inOut",
            immediateRender: false,
            scrollTrigger: {
              trigger: range.selector,
              start: "top 90%",
              end: "top 45%",
              scrub: range.scrub,
            },
            onUpdate: () => {
              if (menuOpen || introTween.current || isStale()) return;
              sceneRef.current.xOffset = lead.xOffset;
            },
          },
        );
        tweens.push(leadTween);
        if (leadTween.scrollTrigger) triggers.push(leadTween.scrollTrigger);
      }
    });

    ScrollTrigger.refresh();

    /** Puts the exact scene of this scroll position on screen, whatever was running before. */
    const settle = () => {
      if (menuOpen) return;
      ScrollTrigger.update();
      const scene = sceneRef.current;
      let index = -1;
      mainTriggers.forEach((trigger, triggerIndex) => {
        if (trigger.progress > 0) index = triggerIndex;
      });
      if (index < 0 && window.scrollY === 0) return;
      introTween.current?.kill();
      introTween.current = null;
      introDone.current = true;
      restReady.current = false;
      if (index < 0) {
        Object.assign(scene, applyResponsive(HOME_SCENES[0], width));
      } else {
        const range = ranges[index];
        const target = applyResponsive(HOME_SCENES[range.to], width);
        const from = pickNumeric(applyResponsive(HOME_SCENES[range.from], width));
        const to = pickNumeric(target);
        const amount = gsap.parseEase("power1.inOut")(mainTriggers[index].progress);
        const numeric: Record<string, number> = {};
        Object.keys(to).forEach((key) => {
          numeric[key] = from[key] + (to[key] - from[key]) * amount;
        });
        applyFlags(target, scene);
        Object.assign(scene, numeric, { numRails: range.snapNumRails ? target.numRails : Math.round(numeric.numRails) });
      }
      snapKey.current += 1;
    };
    // The browser jumps when it restores the position after "back". The scenes only know how to travel.
    let lastY = window.scrollY;
    const onJump = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) > window.innerHeight) settle();
      lastY = y;
    };
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) settle();
    };
    if (window.scrollY > 0) settle();
    window.addEventListener("scroll", onJump, { passive: true });
    window.addEventListener("pageshow", onPageShow);
    return () => {
      window.removeEventListener("scroll", onJump);
      window.removeEventListener("pageshow", onPageShow);
      tweens.forEach((tween) => tween.kill());
      triggers.forEach((trigger) => trigger.kill());
    };
  }, [isHome, menuOpen]);

  useEffect(() => {
    if (!isHome) return;
    const onMove = (event: MouseEvent) => {
      if (!restReady.current || window.scrollY !== 0 || menuOpen) return;
      const height = window.innerHeight;
      const tilt = 85 + ((event.clientY - height / 2) / (height / 2)) * 5;
      const pan = 6 * ((event.clientX - window.innerWidth / 2) / (window.innerWidth / 2));
      mouseTween.current?.kill();
      mouseTween.current = gsap.to(parallax.current, {
        tilt,
        pan,
        duration: 4,
        ease: "power2.out",
        overwrite: true,
      });
    };
    const onScroll = () => {
      if (window.scrollY > 0) {
        mouseTween.current?.kill();
        mouseTween.current = null;
        parallax.current.tilt = 85;
        parallax.current.pan = 0;
      }
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
      mouseTween.current?.kill();
    };
  }, [isHome, menuOpen]);

  useEffect(() => {
    const width = window.innerWidth;
    const mobile = width < 768;
    const menuScene = applyResponsive(
      {
        ...MENU_SCENE,
        circleSize: mobile ? 90 : MENU_SCENE.circleSize,
        xOffset: width * (mobile ? 0.35 : 0.28),
      },
      width,
    );
    menuScene.xOffset = width * (mobile ? 0.35 : 0.28);
    menuScene.circleSize = mobile ? 90 : MENU_SCENE.circleSize;

    if (menuOpen) {
      if (isHome) {
        // The page cannot scroll while the menu is open, so this is the scene to return to.
        if (introTween.current) {
          introTween.current.kill();
          introTween.current = null;
          introDone.current = true;
          sceneBeforeMenu.current = applyResponsive(HOME_SCENES[0], width);
        } else {
          sceneBeforeMenu.current = cloneScene(sceneRef.current);
        }
      }
      const from = {
        ...menuScene,
        draw: 0,
        dotSize: 0,
        circleSize: 0.6 * menuScene.circleSize,
        speed: 100,
      };
      Object.assign(sceneRef.current, from);
      const numeric = pickNumeric(from);
      menuTween.current?.kill();
      menuTween.current = gsap.to(numeric, {
        ...pickNumeric(menuScene),
        duration: isHome ? 0.55 : 0.5,
        ease: "power3.out",
        onUpdate: () => {
          Object.assign(sceneRef.current, numeric, { numRails: Math.round(numeric.numRails) });
        },
        onComplete: () => {
          Object.assign(sceneRef.current, menuScene);
        },
      });
      applyFlags(menuScene, sceneRef.current);
      return;
    }

    menuTween.current?.kill();
    menuTween.current = null;
    const previous = sceneBeforeMenu.current;
    sceneBeforeMenu.current = null;
    if (!isHome) return;
    if (previous) Object.assign(sceneRef.current, previous);
    ScrollTrigger.refresh();
    restReady.current = window.scrollY === 0;
  }, [menuOpen, isHome]);

  const visible = isHome || menuOpen;
  const zClass = menuOpen || (isHome && isAbove) ? (menuOpen ? "z-[60]" : "z-10") : "";

  return (
    <div
      className={`pointer-events-none fixed inset-x-0 top-0 h-[100vh] ${zClass}`}
      style={{ opacity: visible ? 1 : 0, transition: "opacity 400ms ease" }}
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}

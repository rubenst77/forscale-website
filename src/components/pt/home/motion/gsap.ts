"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export const MOTION = "(prefers-reduced-motion: no-preference)";
export const FULL = "(min-width: 900px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)";
export const SIMPLE =
  "(max-width: 899.98px) and (prefers-reduced-motion: no-preference), (max-height: 699.98px) and (prefers-reduced-motion: no-preference)";

/** True when the element is already on screen, so hiding it to animate it in would flash. */
export const isPast = (element: Element, ratio: number) =>
  element.getBoundingClientRect().top < window.innerHeight * ratio;

export { gsap, ScrollTrigger, useGSAP };

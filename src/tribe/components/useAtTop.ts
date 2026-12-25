"use client";

import { useSyncExternalStore } from "react";

type Place = "top" | "away" | "jumped";

let place: Place = "top";
let last = 0;
const listeners = new Set<() => void>();

function set(next: Place) {
  if (next === place) return;
  place = next;
  listeners.forEach((notify) => notify());
}

function onScroll() {
  const y = window.scrollY;
  const jump = Math.abs(y - last) > window.innerHeight;
  last = y;
  if (y < 40) set("top");
  else if (jump) set("jumped");
  else if (place === "top") set("away");
}

function subscribe(notify: () => void) {
  if (listeners.size === 0) {
    last = window.scrollY;
    place = last < 40 ? "top" : "jumped";
    window.addEventListener("scroll", onScroll, { passive: true });
  }
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
    if (listeners.size === 0) window.removeEventListener("scroll", onScroll);
  };
}

/**
 * Where the visitor is on the home page. "jumped" means the browser went straight to a lower part
 * ("back" does this), so what belongs to the top should leave at once, without a fade.
 */
export function useAtTop() {
  const value = useSyncExternalStore(
    subscribe,
    () => place,
    () => "top" as Place,
  );
  return { atTop: value === "top", instant: value === "jumped" };
}

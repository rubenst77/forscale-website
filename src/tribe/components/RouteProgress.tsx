"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/** A thin bar for slow connections only. Pages that open at once show nothing. */
export function RouteProgress() {
  const pathname = usePathname();
  const barRef = useRef<HTMLDivElement>(null);
  const running = useRef(false);
  const timers = useRef<number[]>([]);
  const lastPath = useRef(pathname);
  const finishRef = useRef(() => {});

  useEffect(() => {
    const clear = () => {
      timers.current.forEach((id) => window.clearTimeout(id));
      timers.current = [];
    };

    const start = () => {
      const bar = barRef.current;
      if (!bar || running.current) return;
      running.current = true;
      clear();
      timers.current.push(
        window.setTimeout(() => {
          bar.style.transition = "none";
          bar.style.transform = "scaleX(0)";
          bar.style.opacity = "1";
          void bar.offsetWidth;
          bar.style.transition = "transform 8000ms cubic-bezier(0.05, 0.7, 0.1, 1)";
          bar.style.transform = "scaleX(0.85)";
        }, 250),
      );
      timers.current.push(window.setTimeout(finish, 15000));
    };

    const finish = () => {
      const bar = barRef.current;
      if (!bar || !running.current) return;
      running.current = false;
      clear();
      // The page arrived before the bar was needed, so nothing is shown.
      if (bar.style.opacity !== "1") return;
      bar.style.transition = "transform 0.2s ease-out";
      bar.style.transform = "scaleX(1)";
      timers.current.push(
        window.setTimeout(() => {
          bar.style.transition = "opacity 0.3s ease-out";
          bar.style.opacity = "0";
        }, 220),
      );
      timers.current.push(
        window.setTimeout(() => {
          bar.style.transition = "none";
          bar.style.transform = "scaleX(0)";
        }, 600),
      );
    };

    const onClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as HTMLElement | null)?.closest?.("a");
      if (!link) return;
      const href = link.getAttribute("href");
      if (!href || (link.target && link.target !== "_self") || link.hasAttribute("download")) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname !== window.location.pathname) start();
    };

    finishRef.current = finish;
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      clear();
    };
  }, []);

  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    finishRef.current();
  }, [pathname]);

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[100] h-2 origin-left bg-accent-orange"
      style={{ transform: "scaleX(0)", opacity: 0 }}
    />
  );
}

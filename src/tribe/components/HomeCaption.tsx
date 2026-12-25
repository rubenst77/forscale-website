"use client";

import { SITE } from "@/tribe/content/site";
import { useAtTop } from "@/tribe/components/useAtTop";

export function HomeCaption() {
  const { atTop: visible, instant: jumped } = useAtTop();

  return (
    <>
      <div
        style={jumped ? { transition: "none" } : undefined}
        className={`pointer-events-none fixed inset-x-0 bottom-[120px] z-[55] flex justify-center px-6 transition-all duration-700 lg:bottom-[108px] ${
          visible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
        }`}
      >
        <p className="max-w-[68vw] text-center font-caption text-xs uppercase tracking-wider text-foreground-primary lg:max-w-[75vw] lg:text-sm">
          {SITE.caption}
        </p>
      </div>
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-x-0 bottom-0 z-[52] h-48 bg-background-primary transition-opacity duration-500 lg:h-44 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
        style={{
          transition: jumped ? "none" : undefined,
          maskImage:
            "linear-gradient(to top, rgb(0, 0, 0) 0%, rgb(0, 0, 0) 25%, rgba(0, 0, 0, 0.96) 34.375%, rgba(0, 0, 0, 0.85) 43.75%, rgba(0, 0, 0, 0.69) 53.125%, rgba(0, 0, 0, 0.5) 62.5%, rgba(0, 0, 0, 0.31) 71.875%, rgba(0, 0, 0, 0.15) 81.25%, rgba(0, 0, 0, 0.04) 90.625%, transparent 100%)",
        }}
      />
    </>
  );
}

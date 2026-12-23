"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV_LINKS, SOCIAL_LINKS } from "@/tribe/content/site";
import { TribeButton } from "@/tribe/components/TribeButton";
import { Wordmark } from "@/tribe/components/Wordmark";

function MenuDots({ open, hovered }: { open: boolean; hovered: boolean }) {
  const dots = [
    [3, 3],
    [13, 3],
    [23, 3],
    [3, 13],
    [13, 13],
    [23, 13],
  ];
  return (
    <svg width="26" height="16" viewBox="0 0 26 16" fill="none" aria-hidden="true" style={{ overflow: "visible" }}>
      {dots.map(([cx, cy], i) => {
        const hide = open && (i === 0 || i === 2 || i === 3 || i === 5);
        const dx = open ? (cx < 13 ? 6 : cx > 13 ? -6 : 0) : hovered ? (cx - 13) * 0.08 : 0;
        const dy = open ? (cy < 8 ? 4 : -4) : 0;
        return (
          <circle
            key={`${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r="3"
            fill="currentColor"
            style={{
              opacity: hide ? 0 : 1,
              transform: `translate(${dx}px, ${dy}px)`,
              transition:
                "transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.32s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          />
        );
      })}
    </svg>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const circleRef = useRef<HTMLDivElement>(null);
  const darkHero =
    pathname.startsWith("/careers") ||
    /^\/articles\/.+/.test(pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const circle = circleRef.current;
    if (!circle) return;
    if (open) {
      circle.style.transition = "transform 700ms cubic-bezier(0.625, 0.05, 0, 1)";
      circle.style.transform = "scale(1)";
    } else {
      circle.style.transition = "transform 500ms cubic-bezier(0.625, 0.05, 0, 1)";
      circle.style.transform = "scale(0)";
    }
  }, [open]);

  const inverted = open || (darkHero && !scrolled);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 z-[50] bg-background-primary/95 backdrop-blur-md"
        style={{
          top: "var(--announce-offset, 0px)",
          height: "calc(var(--header-height, 116px) + 24px)",
          opacity: scrolled && !open ? 1 : 0,
          transition: "opacity 300ms",
          maskImage:
            "linear-gradient(to bottom, #000 0%, #000 50%, rgba(0,0,0,0.96) 56.25%, rgba(0,0,0,0.85) 62.5%, rgba(0,0,0,0.69) 68.75%, rgba(0,0,0,0.5) 75%, rgba(0,0,0,0.31) 81.25%, rgba(0,0,0,0.15) 87.5%, rgba(0,0,0,0.04) 93.75%, transparent 100%)",
        }}
      />
      <header
        className="fixed inset-x-0 z-[70]"
        style={{ top: "var(--announce-offset, 0px)" }}
      >
        <div className="container relative mx-auto flex items-center justify-between gap-10 px-5 py-6 lg:px-10 lg:py-10">
          <Link href="/" className="hidden cursor-pointer lg:block" aria-label="Go to home">
            <Wordmark fill={inverted ? "#FAFAF8" : "#06141B"} />
          </Link>
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <Link href="/" className="cursor-pointer" aria-label="Go to home">
              <span className="relative inline-block" style={{ width: 30, height: 36 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/brand/symbol.svg" alt="Tribe AI symbol logo" width={30} height={36} />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 transition-opacity duration-300 ease-out"
                  style={{
                    opacity: inverted ? 1 : 0,
                    backgroundColor: "#FAFAF8",
                    maskImage: "url(/brand/symbol.svg)",
                    maskRepeat: "no-repeat",
                    maskPosition: "center",
                    maskSize: "contain",
                  }}
                />
              </span>
            </Link>
          </div>
          <div className="ml-auto w-25 lg:ml-0">
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              className={`cursor-pointer transition-colors duration-300 lg:float-right ${
                inverted ? "text-background-primary" : "text-background-quaternary"
              }`}
              onClick={() => setOpen((v) => !v)}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
            >
              <MenuDots open={open} hovered={hovered} />
            </button>
          </div>
        </div>
      </header>

      <div className="pointer-events-none fixed inset-x-0 top-0 z-[55] h-screen overflow-hidden">
        <div
          ref={circleRef}
          className="absolute rounded-full bg-foreground-primary"
          style={{
            width: "220vmax",
            height: "220vmax",
            left: "calc(100% - 56px)",
            top: 28,
            transform: "scale(0)",
            transformOrigin: "center",
            marginLeft: "-110vmax",
            marginTop: "-110vmax",
          }}
        />
      </div>

      <div
        className={`fixed inset-0 z-[65] flex flex-col items-center justify-center gap-8 px-6 transition-opacity duration-500 ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <nav className="flex flex-col items-center gap-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-serif text-4xl font-light text-background-primary transition-opacity duration-300 hover:opacity-60 lg:text-5xl"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <TribeButton href="/contact" variant="outline-light">
          Start a conversation
        </TribeButton>
        <div className="mt-6 flex items-center gap-3 font-caption text-xs uppercase tracking-wider text-background-primary/50">
          {SOCIAL_LINKS.map((link, i) => (
            <span key={link.href} className="flex items-center gap-3">
              {i > 0 ? <span>•</span> : null}
              <a href={link.href} target="_blank" rel="noopener noreferrer" className="hover:text-brand">
                {link.label}
              </a>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}

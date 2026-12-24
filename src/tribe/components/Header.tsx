"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { NAV_LINKS, SOCIAL_LINKS } from "@/tribe/content/site";
import { VISIBILITY } from "@/tribe/content/visibility";
import { TribeButton } from "@/tribe/components/TribeButton";
import { Wordmark } from "@/tribe/components/Wordmark";

function MenuDots({ open, hovered }: { open: boolean; hovered: boolean }) {
  const dots = [
    { cx: 3, cy: 3, hx: -1.5, hy: -1.5, ox: 0, oy: 0 },
    { cx: 13, cy: 3, hx: 0, hy: -1.5, ox: 0, oy: 5 },
    { cx: 23, cy: 3, hx: 1.5, hy: -1.5, ox: 0, oy: 0 },
    { cx: 3, cy: 13, hx: -1.5, hy: 1.5, ox: 0, oy: 0 },
    { cx: 13, cy: 13, hx: 0, hy: 1.5, ox: 0, oy: -5 },
    { cx: 23, cy: 13, hx: 1.5, hy: 1.5, ox: 0, oy: 0 },
  ];
  return (
    <svg width="26" height="16" viewBox="0 0 26 16" fill="none" aria-hidden="true" style={{ overflow: "visible" }}>
      {dots.map((dot) => {
        const hide = open && (dot.ox !== 0 || dot.oy !== 0);
        const dx = (open ? dot.ox : 0) + (hovered && !hide ? dot.hx : 0);
        const dy = (open ? dot.oy : 0) + (hovered && !hide ? dot.hy : 0);
        return (
          <circle
            key={`${dot.cx}-${dot.cy}`}
            cx={dot.cx}
            cy={dot.cy}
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
  const [hidden, setHidden] = useState(false);
  const [darkHero, setDarkHero] = useState(false);
  const circleRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const updateDark = () => {
      const dark = document.querySelector("[data-header-dark]");
      const header = headerRef.current;
      setDarkHero(Boolean(dark && header && dark.getBoundingClientRect().bottom > header.getBoundingClientRect().bottom));
    };
    updateDark();
    window.addEventListener("scroll", updateDark, { passive: true });
    window.addEventListener("resize", updateDark);
    return () => {
      window.removeEventListener("scroll", updateDark);
      window.removeEventListener("resize", updateDark);
    };
  }, [pathname]);

  useEffect(() => {
    const updateHidden = () => {
      const footer = document.getElementById("footer");
      if (!footer) {
        setHidden(false);
        return;
      }
      const headerH = (headerRef.current?.offsetHeight ?? 0) + 24 + 80;
      setHidden(footer.getBoundingClientRect().top <= headerH);
    };
    updateHidden();
    window.addEventListener("scroll", updateHidden, { passive: true });
    window.addEventListener("resize", updateHidden);
    return () => {
      window.removeEventListener("scroll", updateHidden);
      window.removeEventListener("resize", updateHidden);
    };
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    window.dispatchEvent(new CustomEvent("nav:toggle", { detail: { open } }));
    const circle = circleRef.current;
    const button = buttonRef.current;
    if (!circle || !button) return;
    const rect = button.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y)) + 16;
    circle.style.width = `${radius * 2}px`;
    circle.style.height = `${radius * 2}px`;
    circle.style.left = `${x - radius}px`;
    circle.style.top = `${y - radius}px`;
    if (open) {
      circle.style.transition = "transform 500ms cubic-bezier(0.22, 1, 0.36, 1)";
      circle.style.transform = "scale(1)";
    } else {
      circle.style.transition = "transform 550ms cubic-bezier(0.65, 0, 0.35, 1)";
      circle.style.transform = "scale(0)";
    }
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const goHome = (event: MouseEvent<HTMLAnchorElement>) => {
    setOpen(false);
    if (pathname !== "/" || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    const lenis = (window as Window & { __lenis?: { scrollTo: (n: number, o: { duration: number; force: boolean }) => void } }).__lenis;
    if (lenis) lenis.scrollTo(0, { duration: 1.2, force: true });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const symbol = (
    <span className="relative inline-block" style={{ width: 36, height: 35 }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/symbol.svg" alt="" width={36} height={35} />
    </span>
  );

  const inverted = open || (darkHero && !scrolled);
  const showBar = scrolled && !open && !hidden;

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 z-[50] bg-background-primary/95 backdrop-blur-md"
        style={{
          top: "var(--announce-offset, 0px)",
          height: "calc(var(--header-height, 116px) + 24px)",
          opacity: showBar ? 1 : 0,
          marginTop: hidden ? "calc(-1 * (var(--header-height, 200px) + 24px))" : "0px",
          transition: "margin-top 400ms cubic-bezier(0.625, 0.05, 0, 1), opacity 300ms",
          maskImage:
            "linear-gradient(to bottom, #000 0%, #000 50%, rgba(0,0,0,0.96) 56.25%, rgba(0,0,0,0.85) 62.5%, rgba(0,0,0,0.69) 68.75%, rgba(0,0,0,0.5) 75%, rgba(0,0,0,0.31) 81.25%, rgba(0,0,0,0.15) 87.5%, rgba(0,0,0,0.04) 93.75%, transparent 100%)",
        }}
      />
      <header
        ref={headerRef}
        className="fixed inset-x-0 z-[70]"
        style={{
          top: "var(--announce-offset, 0px)",
          marginTop: hidden && !open ? "calc(-1 * (var(--header-height, 200px) + 24px))" : "0px",
          transition: "margin-top 400ms cubic-bezier(0.625, 0.05, 0, 1)",
        }}
      >
        <div className="container relative mx-auto flex items-center justify-between gap-10 px-5 py-6 lg:px-10 lg:py-10">
          <Link href="/" className="hidden cursor-pointer lg:block" aria-label="Go to home" onClick={goHome}>
            <Wordmark fill={inverted ? "#fdf7f0" : "#070a14"} accent={inverted ? "#ED7151" : "#D8583B"} />
          </Link>
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <Link href="/about-us" className="hidden cursor-pointer lg:block" aria-label="About ForScale" onClick={() => setOpen(false)}>
              {symbol}
            </Link>
            {/* The wordmark is hidden on mobile, so there the symbol leads home. */}
            <Link href="/" className="cursor-pointer lg:hidden" aria-label="Go to home" onClick={goHome}>
              {symbol}
            </Link>
          </div>
          <div className="w-25">
            <button
              ref={buttonRef}
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              className={`cursor-pointer transition-colors duration-300 lg:float-right text-brand`}
              onClick={() => setOpen((v) => !v)}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
            >
              <MenuDots open={open} hovered={hovered} />
            </button>
          </div>
        </div>
      </header>

      <div className="pointer-events-none fixed inset-x-0 top-0 z-[55] h-screen overflow-hidden" style={{ zIndex: 56 }}>
        <div
          ref={circleRef}
          className="absolute rounded-full bg-foreground-primary"
          style={{
            backgroundColor: "var(--color-night)",
            transform: "scale(0)",
            transformOrigin: "center",
            willChange: "transform",
          }}
        />
      </div>

      <div
        className={`fixed top-0 inset-x-0 z-[65] flex h-full flex-col items-start px-8 pt-32 lg:px-0 lg:pl-[50vw] ${
          open ? "pointer-events-auto" : "pointer-events-none"
        }`}
        style={{ paddingBottom: 80 }}
        onClick={(event) => {
          if (!(event.target as HTMLElement).closest("a")) setOpen(false);
        }}
      >
        <div className="my-auto flex h-full max-h-245 flex-col items-start justify-between pt-[6vh]">
          {NAV_LINKS.map((link, index) => {
            const className =
              "whitespace-pre-line font-serif text-[clamp(40px,6vh,80px)] font-light leading-none text-brand-light transition-colors duration-200 hover:text-brand";
            const style = {
              opacity: open ? 1 : 0,
              transform: open ? "translateY(0)" : "translateY(28px)",
              transition: open
                ? `opacity 0.5s ease-out ${0.3 + 0.06 * index}s, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) ${0.3 + 0.06 * index}s, color 0.2s`
                : "opacity 0.25s ease-out, transform 0.3s ease-in, color 0.2s",
            };
            if (link.href.startsWith("http")) {
              return (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className={className}
                  style={style}
                >
                  {link.label}
                </a>
              );
            }
            return (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className={className} style={style}>
                {link.label}
              </Link>
            );
          })}
          <div
            style={{
              opacity: open ? 1 : 0,
              transform: open ? "translateY(0)" : "translateY(28px)",
              transition: open
                ? "opacity 0.5s ease-out 0.54s, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.54s"
                : "opacity 0.25s ease-out, transform 0.3s ease-in",
            }}
          >
            <TribeButton href="/contact" variant="outline-light" onClick={() => setOpen(false)}>
              Start a conversation
            </TribeButton>
          </div>
          <div
            className="flex items-center gap-4 font-tribe-caption text-brand-light/50"
            style={{
              opacity: open ? 1 : 0,
              transition: open ? "opacity 0.5s ease-out 0.66s" : "opacity 0.25s ease-out",
            }}
          >
            {VISIBILITY.social
              ? SOCIAL_LINKS.map((link, i) => (
                  <span key={link.href} className="flex items-center gap-x-3">
                    {i > 0 ? <span>•</span> : null}
                    <a href={link.href} target="_blank" rel="noopener noreferrer" className="font-caption text-xs uppercase tracking-wider transition-all duration-300 hover:text-brand">
                      {link.label}
                    </a>
                  </span>
                ))
              : null}
          </div>
        </div>
      </div>
    </>
  );
}

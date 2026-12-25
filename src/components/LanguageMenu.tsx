"use client";

import { useEffect, useRef, useState } from "react";
import { LanguageLinks } from "@/components/LanguageLinks";
import type { ArticleSlugs, Locale } from "@/lib/i18n";

/** The language button in the header. */
export function LanguageMenu({ locale, label, articles, inverted }: { locale: Locale; label: string; articles: ArticleSlugs; inverted: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (event: Event) => {
      if (event instanceof KeyboardEvent ? event.key === "Escape" : !ref.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <div ref={ref} className="language" data-open={open || undefined}>
      <button
        type="button"
        aria-expanded={open}
        aria-label={`${label}: ${locale.toUpperCase()}`}
        className={`language-button font-caption uppercase tracking-wider ${inverted ? "text-background-primary" : "text-foreground-primary"}`}
        onClick={() => setOpen((value) => !value)}
      >
        {locale}
        <svg width="9" height="6" viewBox="0 0 9 6" fill="none" aria-hidden="true">
          <path d="M1 1l3.5 3.5L8 1" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <LanguageLinks locale={locale} label={label} articles={articles} className="language-list" hidden={!open} />
    </div>
  );
}

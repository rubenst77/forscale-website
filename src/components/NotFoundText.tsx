"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Button } from "@/components/Button";
import type { Dictionary } from "@/content/locales";
import { DEFAULT_LOCALE, localeOf, PAGES, type Locale } from "@/lib/i18n";

const never = () => () => {};

/** The 404 page, in the language of the address that was typed. */
export function NotFoundText({ texts }: { texts: Record<Locale, Dictionary["notFound"]> }) {
  // The same file answers every wrong address, so the language is only known in the browser.
  const locale = useSyncExternalStore(never, () => localeOf(window.location.pathname), () => DEFAULT_LOCALE);
  const t = texts[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <main className="container mx-auto flex min-h-screen flex-col justify-between gap-16 px-5 py-6 lg:px-10 lg:py-10">
      <a href={PAGES.home[locale]} aria-label="ForScale AI">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/symbol.svg" alt="" width={36} height={35} />
      </a>
      <div className="flex max-w-2xl flex-col items-start gap-6">
        <p className="font-caption text-xs uppercase tracking-wider">{t.label}</p>
        <h1 className="text-balance font-serif text-4xl font-light leading-[1.2] lg:text-6xl">{t.title}</h1>
        <p className="max-w-md text-lg leading-relaxed text-foreground-primary/70">{t.body}</p>
        <Button href={PAGES.home[locale]}>{t.button}</Button>
      </div>
      <span aria-hidden="true" />
    </main>
  );
}

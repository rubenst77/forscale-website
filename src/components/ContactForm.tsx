"use client";

import { FormEvent, useState, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowDots } from "@/components/ArrowDots";
import type { Dictionary } from "@/content/locales";
import { CONTACT_EMAIL } from "@/lib/constants";
import { PAGES, type Locale } from "@/lib/i18n";

const FIELD =
  "w-full bg-transparent border-b border-background-tertiary py-3 text-foreground-primary placeholder:text-background-quaternary placeholder:font-normal focus:border-brand focus:outline-none transition-colors duration-300";

/** A question answered with one click. A second click clears the answer. */
function Choice({
  label,
  name,
  options,
  value,
  onChange,
}: {
  label: string;
  name: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-col gap-3.5">
      <span className="font-caption text-xs uppercase tracking-wider text-foreground-primary/65">{label}</span>
      <div className="flex flex-wrap gap-3">
        {options.map((item) => {
          const selected = value === item;
          return (
            <button
              key={item}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(selected ? "" : item)}
              className={`cursor-pointer rounded-full border px-5 py-2.5 text-sm transition-all duration-300 ${
                selected
                  ? "border-foreground-primary bg-foreground-primary text-background-primary"
                  : "border-background-tertiary text-foreground-primary/70 hover:border-foreground-primary/40 hover:text-foreground-primary"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>
      <input type="hidden" name={name} value={value} />
    </div>
  );
}

export function ContactForm({ locale, t }: { locale: Locale; t: Dictionary["contact"]["form"] }) {
  const [timeline, setTimeline] = useState("");
  const [source, setSource] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name) ?? "");
    setStatus("sending");
    const payload = {
      name: field("fullName"),
      email: field("email"),
      role: field("title"),
      company: field("company"),
      message: field("needs"),
      timeline,
      source,
      language: locale,
      // Hidden from people. Only robots fill it in.
      website: field("company_url"),
    };
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      setStatus(response.ok ? "ok" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "ok") {
    return (
      <div className="flex flex-col gap-4 py-8">
        <p className="font-serif text-3xl font-light">{t.sentTitle}</p>
        <p className="text-foreground-primary/70">{t.sentBody}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-10">
      <div aria-hidden="true" className="absolute -left-[9999px] top-0 h-0 w-0 overflow-hidden">
        <label htmlFor="company_url">Company URL</label>
        <input id="company_url" type="text" tabIndex={-1} autoComplete="off" name="company_url" />
      </div>
      <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2">
        <div className="flex flex-col gap-2.5">
          <label htmlFor="fullName" className="font-caption text-xs uppercase tracking-wider text-foreground-primary/65">
            {t.name}
          </label>
          <input id="fullName" type="text" autoComplete="name" required placeholder={t.namePlaceholder} className={FIELD} name="fullName" />
        </div>
        <div className="flex flex-col gap-2.5">
          <label htmlFor="email" className="font-caption text-xs uppercase tracking-wider text-foreground-primary/65">
            {t.email}
          </label>
          <input id="email" type="email" autoComplete="email" required placeholder={t.emailPlaceholder} className={FIELD} name="email" />
        </div>
        <div className="flex flex-col gap-2.5">
          <label htmlFor="title" className="font-caption text-xs uppercase tracking-wider text-foreground-primary/65">
            {t.role}
          </label>
          <input id="title" type="text" autoComplete="organization-title" placeholder={t.rolePlaceholder} className={FIELD} name="title" />
        </div>
        <div className="flex flex-col gap-2.5">
          <label htmlFor="company" className="font-caption text-xs uppercase tracking-wider text-foreground-primary/65">
            {t.company}
          </label>
          <input id="company" type="text" autoComplete="organization" placeholder={t.companyPlaceholder} className={FIELD} name="company" />
        </div>
      </div>
      <div className="flex flex-col gap-2.5">
        <label htmlFor="needs" className="font-caption text-xs uppercase tracking-wider text-foreground-primary/65">
          {t.needs}
        </label>
        <textarea
          id="needs"
          name="needs"
          rows={3}
          required
          placeholder={t.needsPlaceholder}
          className={`${FIELD} resize-none`}
        />
      </div>
      <Choice label={t.timeline} name="timeline" options={t.timelines} value={timeline} onChange={setTimeline} />
      <Choice
        label={t.source}
        name="referral"
        options={t.sources}
        value={source}
        onChange={setSource}
      />
      <div className="flex flex-col gap-4 pt-2">
        <button
          className="group relative isolate cursor-pointer rounded-md px-6 py-2.5 font-caption text-sm uppercase tracking-wider text-background-secondary transition-[padding-right,color] duration-[450ms] ease-[cubic-bezier(0.625,0.05,0,1)] before:absolute before:inset-0 before:-z-10 before:rounded-md before:bg-foreground-primary before:transition-[inset,background-color,border-color] before:duration-[450ms] before:ease-[cubic-bezier(0.625,0.05,0,1)] hover:pr-[26px] hover:text-[var(--btn-fg)] hover:before:-inset-1 hover:before:bg-[var(--btn-brand)] active:before:-inset-0.5 active:before:duration-150 active:before:ease-out"
          style={{ "--btn-brand": "#d8583b", "--btn-fg": "#070a14" } as CSSProperties}
          type="submit"
          aria-busy={status === "sending"}
        >
          <span className="inline-block select-none transition-transform duration-[450ms] ease-[cubic-bezier(0.625,0.05,0,1)]">
            {status === "sending" ? t.sending : t.send}
          </span>
          <span
            aria-hidden="true"
            className="inline-block w-0 align-middle transition-[width] duration-[450ms] ease-[cubic-bezier(0.625,0.05,0,1)] group-hover:w-[calc(1em-2px)]"
          />
          <ArrowDots className="pointer-events-none absolute top-1/2 right-3 h-[1.65em] w-auto -translate-y-1/2 text-current" />
        </button>
        {status === "error" ? (
          <p role="alert" className="text-sm text-foreground-primary">
            {t.error}{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        ) : null}
        <p className="contact-privacy">
          {t.privacy} <Link href={PAGES.privacy[locale]}>{t.privacyLink}</Link>.
        </p>
      </div>
    </form>
  );
}

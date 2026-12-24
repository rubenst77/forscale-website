"use client";

import { FormEvent, useState, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowDots } from "@/tribe/components/ArrowDots";

const TIMELINES = ["Immediate", "This quarter", "This year", "Not sure"];

const FIELD =
  "w-full bg-transparent border-b border-background-tertiary py-3 text-foreground-primary placeholder:text-background-quaternary placeholder:font-normal focus:border-brand focus:outline-none transition-colors duration-300";

export function ContactForm() {
  const [timeline, setTimeline] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (String(data.get("company_url") ?? "").trim()) return;
    setStatus("sending");
    const payload = {
      name: String(data.get("fullName") ?? ""),
      email: String(data.get("email") ?? ""),
      company: String(data.get("company") ?? ""),
      subject: "outro",
      message: [
        `Title: ${String(data.get("title") ?? "")}`,
        `Needs: ${String(data.get("needs") ?? "")}`,
        `Timeline: ${timeline || "Not specified"}`,
        `Referral: ${String(data.get("referral") ?? "")}`,
      ].join("\n"),
    };
    try {
      const response = await fetch("/api/contacto", {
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
        <p className="font-serif text-3xl font-light">Thanks, we&apos;ll be in touch.</p>
        <p className="text-foreground-primary/70">We received your note and will get back to you shortly.</p>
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
          <label htmlFor="fullName" className="font-caption text-xs uppercase tracking-wider text-foreground-primary/50">
            Full name
          </label>
          <input id="fullName" type="text" autoComplete="name" required placeholder="Jane Doe" className={FIELD} name="fullName" />
        </div>
        <div className="flex flex-col gap-2.5">
          <label htmlFor="email" className="font-caption text-xs uppercase tracking-wider text-foreground-primary/50">
            Email
          </label>
          <input id="email" type="email" autoComplete="email" required placeholder="jane@company.com" className={FIELD} name="email" />
        </div>
        <div className="flex flex-col gap-2.5">
          <label htmlFor="title" className="font-caption text-xs uppercase tracking-wider text-foreground-primary/50">
            Title
          </label>
          <input id="title" type="text" autoComplete="organization-title" placeholder="Operations manager" className={FIELD} name="title" />
        </div>
        <div className="flex flex-col gap-2.5">
          <label htmlFor="company" className="font-caption text-xs uppercase tracking-wider text-foreground-primary/50">
            Company name
          </label>
          <input id="company" type="text" autoComplete="organization" placeholder="Acme Inc." className={FIELD} name="company" />
        </div>
      </div>
      <div className="flex flex-col gap-2.5">
        <label htmlFor="needs" className="font-caption text-xs uppercase tracking-wider text-foreground-primary/50">
          Tell us about your needs
        </label>
        <textarea
          id="needs"
          name="needs"
          rows={3}
          required
          placeholder="What would you like to improve, and how do you do it today?"
          className={`${FIELD} resize-none`}
        />
      </div>
      <div className="flex flex-col gap-3.5">
        <span className="font-caption text-xs uppercase tracking-wider text-foreground-primary/50">What is your timeline?</span>
        <div className="flex flex-wrap gap-3">
          {TIMELINES.map((item) => {
            const selected = timeline === item;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={selected}
                onClick={() => setTimeline(selected ? "" : item)}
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
        <input type="hidden" name="timeline" value={timeline} />
      </div>
      <div className="flex flex-col gap-2.5">
        <label htmlFor="referral" className="font-caption text-xs uppercase tracking-wider text-foreground-primary/50">
          How did you hear about ForScale?
        </label>
        <input
          id="referral"
          type="text"
          placeholder="A colleague, Google, LinkedIn"
          className={FIELD}
          name="referral"
        />
      </div>
      <div className="flex flex-col gap-4 pt-2">
        <button
          className="group relative isolate cursor-pointer rounded-md px-6 py-2.5 font-caption text-sm uppercase tracking-wider text-background-secondary transition-[padding-right,color] duration-[450ms] ease-[cubic-bezier(0.625,0.05,0,1)] before:absolute before:inset-0 before:-z-10 before:rounded-md before:bg-foreground-primary before:transition-[inset,background-color,border-color] before:duration-[450ms] before:ease-[cubic-bezier(0.625,0.05,0,1)] hover:pr-[26px] hover:text-[var(--btn-fg)] hover:before:-inset-1 hover:before:bg-[var(--btn-brand)] active:before:-inset-0.5 active:before:duration-150 active:before:ease-out"
          style={{ "--btn-brand": "#d8583b", "--btn-fg": "#070a14" } as CSSProperties}
          type="submit"
          aria-busy={status === "sending"}
        >
          <span className="inline-block select-none transition-transform duration-[450ms] ease-[cubic-bezier(0.625,0.05,0,1)]">
            {status === "sending" ? "Sending..." : "Send Message"}
          </span>
          <span
            aria-hidden="true"
            className="inline-block w-0 align-middle transition-[width] duration-[450ms] ease-[cubic-bezier(0.625,0.05,0,1)] group-hover:w-[calc(1em-2px)]"
          />
          <ArrowDots className="pointer-events-none absolute top-1/2 right-3 h-[1.65em] w-auto -translate-y-1/2 text-current" />
        </button>
        {status === "error" ? (
          <p role="alert" className="text-sm text-foreground-primary">
            Your message was not sent. Please try again, or write to <a href="mailto:admin@forscale.ai" className="underline">admin@forscale.ai</a>.
          </p>
        ) : null}
        <p className="contact-privacy">
          We only use these details to reply to you. See our <Link href="/privacy-policy">Privacy Policy</Link>.
        </p>
      </div>
    </form>
  );
}

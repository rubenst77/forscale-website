"use client";

import { FormEvent, useState } from "react";

const TIMELINES = ["Immediate", "This quarter", "This year", "Not sure"];

export function ContactForm() {
  const [timeline, setTimeline] = useState("This quarter");
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setStatus("sending");
    const payload = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      company: String(data.get("company") ?? ""),
      subject: "outro",
      message: [
        `Title: ${String(data.get("title") ?? "")}`,
        `Needs: ${String(data.get("needs") ?? "")}`,
        `Timeline: ${timeline}`,
        `Source: ${String(data.get("source") ?? "")}`,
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

  return (
    <form onSubmit={onSubmit} className="flex w-full flex-col gap-8 rounded-2xl bg-white p-8 lg:p-10">
      <div className="grid gap-6 md:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className="font-caption text-[11px] uppercase tracking-wider text-foreground-primary/50">Full name</span>
          <input name="name" required placeholder="Jane Doe" className="border-b border-foreground-primary/20 bg-transparent py-2 outline-none" />
        </label>
        <label className="flex flex-col gap-2">
          <span className="font-caption text-[11px] uppercase tracking-wider text-foreground-primary/50">Email</span>
          <input name="email" type="email" required placeholder="jane@company.com" className="border-b border-foreground-primary/20 bg-transparent py-2 outline-none" />
        </label>
        <label className="flex flex-col gap-2">
          <span className="font-caption text-[11px] uppercase tracking-wider text-foreground-primary/50">Title</span>
          <input name="title" placeholder="Head of AI" className="border-b border-foreground-primary/20 bg-transparent py-2 outline-none" />
        </label>
        <label className="flex flex-col gap-2">
          <span className="font-caption text-[11px] uppercase tracking-wider text-foreground-primary/50">Company name</span>
          <input name="company" placeholder="Acme Inc." className="border-b border-foreground-primary/20 bg-transparent py-2 outline-none" />
        </label>
      </div>
      <label className="flex flex-col gap-2">
        <span className="font-caption text-[11px] uppercase tracking-wider text-foreground-primary/50">Tell us about your needs</span>
        <textarea name="needs" required rows={4} placeholder="What are you trying to build, and where are you today?" className="border-b border-foreground-primary/20 bg-transparent py-2 outline-none" />
      </label>
      <div className="flex flex-col gap-3">
        <span className="font-caption text-[11px] uppercase tracking-wider text-foreground-primary/50">What is your timeline?</span>
        <div className="flex flex-wrap gap-2">
          {TIMELINES.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setTimeline(item)}
              className={`rounded-full border px-4 py-2 text-sm ${
                timeline === item
                  ? "border-foreground-primary bg-foreground-primary text-background-primary"
                  : "border-foreground-primary/20"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <label className="flex flex-col gap-2">
        <span className="font-caption text-[11px] uppercase tracking-wider text-foreground-primary/50">How did you hear about Tribe?</span>
        <input name="source" placeholder="A colleague, a talk, our research..." className="border-b border-foreground-primary/20 bg-transparent py-2 outline-none" />
      </label>
      <button
        type="submit"
        className="rounded-md bg-foreground-primary px-6 py-3 font-caption text-sm uppercase tracking-wider text-background-primary"
      >
        {status === "sending" ? "Sending..." : "Send message"}
      </button>
      {status === "ok" ? <p>Thanks — we&apos;ll be in touch.</p> : null}
      {status === "error" ? <p>Something went wrong. Please try again.</p> : null}
    </form>
  );
}

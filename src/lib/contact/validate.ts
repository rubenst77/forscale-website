import { LANGUAGE_NAMES, isLocale } from "@/lib/i18n";

export type ContactMessage = {
  name: string;
  email: string;
  role: string;
  company: string;
  message: string;
  timeline: string;
  source: string;
  language: string;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function text(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

/** Returns the message, or null when something required is missing or a robot filled in the hidden field. */
export function readContact(body: unknown): ContactMessage | null {
  if (!body || typeof body !== "object") return null;
  const record = body as Record<string, unknown>;
  if (text(record.website, 10)) return null;
  const language = text(record.language, 2);
  const message: ContactMessage = {
    name: text(record.name, 120),
    email: text(record.email, 180),
    role: text(record.role, 120),
    company: text(record.company, 160),
    message: text(record.message, 4000),
    timeline: text(record.timeline, 60),
    source: text(record.source, 60),
    language: isLocale(language) ? LANGUAGE_NAMES[language] : "",
  };
  return message.name && EMAIL.test(message.email) && message.message ? message : null;
}

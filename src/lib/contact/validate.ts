export const SUBJECTS = [
  { id: "comercial", label: "Comercial" },
  { id: "eficiencia-operacional", label: "Eficiência operacional" },
  { id: "presenca-digital", label: "Presença digital e aplicações" },
  { id: "outro", label: "Outro assunto" },
] as const;

export type SubjectId = (typeof SUBJECTS)[number]["id"];

export const SEND_ERROR =
  "Não foi possível enviar a mensagem. Tente novamente ou escreva para admin@forscale.ai.";
export const SEND_OK = "Recebemos a sua mensagem. Responderemos para o email que indicou.";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const IDS = new Set<string>(SUBJECTS.map((item) => item.id));

export type ContactValue = {
  name: string;
  email: string;
  company: string;
  subject: string;
  message: string;
};

export type ContactResult =
  | { ok: true; value: ContactValue }
  | { ok: false; field: "name" | "email" | "subject" | "message"; message: string };

export function isSubjectId(value: string): value is SubjectId {
  return IDS.has(value);
}

export function subjectFromQuery(value: string | undefined | null): SubjectId | "" {
  if (!value || !isSubjectId(value)) return "";
  return value;
}

export function bookHref(subject?: string): string {
  if (!subject || !isSubjectId(subject)) return "/book";
  return `/book?assunto=${encodeURIComponent(subject)}`;
}

function text(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

export function validateContact(body: unknown): ContactResult {
  if (!body || typeof body !== "object") {
    return { ok: false, field: "message", message: "Escreva em que podemos ajudar." };
  }
  const record = body as Record<string, unknown>;
  const name = text(record.name, 120);
  const email = text(record.email, 180);
  const company = text(record.company, 160);
  const message = text(record.message, 4000);
  const subject = text(record.subject, 80);

  if (!name) return { ok: false, field: "name", message: "Indique o seu nome." };
  if (!email || !EMAIL.test(email)) {
    return { ok: false, field: "email", message: "Introduza um email para podermos responder." };
  }
  if (subject && !isSubjectId(subject)) {
    return { ok: false, field: "subject", message: "Escolha um assunto da lista." };
  }
  if (!message) return { ok: false, field: "message", message: "Escreva em que podemos ajudar." };

  return { ok: true, value: { name, email, company, subject, message } };
}

type FetchLike = (input: string, init?: RequestInit) => Promise<{ ok: boolean }>;

export async function handleContact(
  body: unknown,
  webhookUrl: string | undefined,
  fetchImpl: FetchLike = fetch,
  sendEmail?: (value: ContactValue) => Promise<boolean>,
): Promise<{ status: number; payload: { ok: boolean; message: string; field?: string; code?: string } }> {
  if (body && typeof body === "object") {
    const trap = (body as Record<string, unknown>).company_website;
    if (typeof trap === "string" && trap.trim()) {
      return { status: 400, payload: { ok: false, message: SEND_ERROR } };
    }
  }

  const parsed = validateContact(body);
  if (!parsed.ok) {
    return { status: 400, payload: { ok: false, field: parsed.field, message: parsed.message } };
  }

  if (sendEmail) {
    return (await sendEmail(parsed.value))
      ? { status: 200, payload: { ok: true, message: SEND_OK } }
      : { status: 502, payload: { ok: false, code: "delivery_failed", message: SEND_ERROR } };
  }

  const url = webhookUrl?.trim() ?? "";
  if (!url) {
    return { status: 503, payload: { ok: false, code: "not_configured", message: SEND_ERROR } };
  }

  try {
    const response = await fetchImpl(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(parsed.value),
    });
    if (!response.ok) {
      return { status: 502, payload: { ok: false, code: "delivery_failed", message: SEND_ERROR } };
    }
  } catch {
    return { status: 502, payload: { ok: false, code: "delivery_failed", message: SEND_ERROR } };
  }

  return { status: 200, payload: { ok: true, message: SEND_OK } };
}

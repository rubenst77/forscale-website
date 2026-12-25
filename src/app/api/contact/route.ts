import { sendContactEmail } from "@/lib/contact/send";
import { readContact } from "@/lib/contact/validate";

const answer = (ok: boolean, status: number, code?: string) => Response.json({ ok, code }, { status });

export async function POST(request: Request) {
  // Only our own pages may use this address.
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== host) return answer(false, 403, "origin");

  const text = await request.text().catch(() => "");
  if (text.length > 20_000) return answer(false, 413, "too_long");

  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return answer(false, 400, "invalid");
  }
  const contact = readContact(body);
  if (!contact) return answer(false, 400, "invalid");

  const key = process.env.RESEND_API_KEY?.trim();
  if (!key) {
    console.error("Contact form: RESEND_API_KEY is missing in Vercel");
    return answer(false, 503, "not_configured");
  }
  const from = process.env.CONTACT_FROM?.trim() || "ForScale website <website@forscale.ai>";
  return (await sendContactEmail(contact, key, from)) ? answer(true, 200) : answer(false, 502, "delivery_failed");
}

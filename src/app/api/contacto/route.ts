import { sendContactEmail } from "@/lib/contact/send";
import { handleContact, SEND_ERROR } from "@/lib/contact/validate";

export async function POST(request: Request) {
  let text = "";
  try {
    text = await request.text();
  } catch {
    return Response.json({ ok: false, message: SEND_ERROR }, { status: 400 });
  }

  if (text.length > 20_000) {
    return Response.json({ ok: false, message: SEND_ERROR }, { status: 413 });
  }

  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return Response.json({ ok: false, message: SEND_ERROR }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CONTACT_FROM?.trim() || "ForScale website <website@forscale.ai>";
  const result = await handleContact(
    body,
    process.env.CONTACT_WEBHOOK_URL,
    fetch,
    key ? (value) => sendContactEmail(value, key, from) : undefined,
  );
  if (result.payload.code === "not_configured") console.error("Contact form: RESEND_API_KEY is missing in Vercel");
  return Response.json(result.payload, { status: result.status });
}

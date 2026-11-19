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

  const result = await handleContact(body, process.env.CONTACT_WEBHOOK_URL);
  return Response.json(result.payload, { status: result.status });
}

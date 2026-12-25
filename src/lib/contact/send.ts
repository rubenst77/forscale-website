import type { ContactValue } from "@/lib/contact/validate";

const INBOX = "admin@forscale.ai";

/**
 * Sends the message to the ForScale inbox through Resend (https://resend.com).
 * RESEND_API_KEY and CONTACT_FROM live in Vercel. The key is never in the code.
 */
export async function sendContactEmail(value: ContactValue, apiKey: string, from: string): Promise<boolean> {
  const lines = [`Name: ${value.name}`, `Email: ${value.email}`, `Company: ${value.company || "Not given"}`, "", value.message];
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json" },
      body: JSON.stringify({
        from,
        to: [INBOX],
        // Pressing "Reply" in the inbox answers the visitor.
        reply_to: value.email,
        subject: `Website: ${value.name}${value.company ? `, ${value.company}` : ""}`.replace(/[\r\n]+/g, " "),
        text: lines.join("\n"),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) console.error("Contact email failed", response.status);
    return response.ok;
  } catch (error) {
    console.error("Contact email failed", error instanceof Error ? error.name : "unknown");
    return false;
  }
}

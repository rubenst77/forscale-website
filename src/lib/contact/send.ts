import { CONTACT_EMAIL } from "@/lib/constants";
import type { ContactMessage } from "@/lib/contact/validate";

/**
 * Sends the message to the ForScale inbox through Resend (https://resend.com).
 * RESEND_API_KEY lives in Vercel, never in the code. CONTACT_FROM is optional.
 */
export async function sendContactEmail(contact: ContactMessage, apiKey: string, from: string): Promise<boolean> {
  const details = [
    ["Name", contact.name],
    ["Email", contact.email],
    ["Title", contact.role],
    ["Company", contact.company],
    ["Timeline", contact.timeline],
    ["Heard about us", contact.source],
    ["Language", contact.language],
  ];
  const text = [...details.filter(([, value]) => value).map(([name, value]) => `${name}: ${value}`), "", contact.message].join("\n");
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json" },
      body: JSON.stringify({
        from,
        to: [CONTACT_EMAIL],
        // Pressing "Reply" in the inbox answers the visitor.
        reply_to: contact.email,
        subject: `Website: ${contact.name}${contact.company ? `, ${contact.company}` : ""}`.replace(/[\r\n]+/g, " "),
        text,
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

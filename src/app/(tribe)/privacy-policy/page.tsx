import type { Metadata } from "next";
import privacy from "@/tribe/content/privacy-policy.json";
import { HtmlBody } from "@/tribe/components/HtmlBody";

export const metadata: Metadata = {
  title: privacy.seoTitle,
  description: privacy.description,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPage() {
  return (
    <main className="w-full">
      <HtmlBody html={privacy.bodyHtml} />
    </main>
  );
}

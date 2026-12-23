import type { Metadata } from "next";
import privacy from "@/tribe/content/privacy-policy.json";
import { HtmlBody } from "@/tribe/components/HtmlBody";

export const metadata: Metadata = {
  title: privacy.seoTitle,
  description: privacy.description,
};

export default function PrivacyPage() {
  return (
    <main className="w-full pt-28">
      <HtmlBody html={privacy.bodyHtml} />
    </main>
  );
}

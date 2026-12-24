import type { Metadata } from "next";
import { notFound } from "next/navigation";
import privacy from "@/tribe/content/privacy-policy.json";
import { VISIBILITY } from "@/tribe/content/visibility";
import { HtmlBody } from "@/tribe/components/HtmlBody";

export const metadata: Metadata = {
  title: privacy.seoTitle,
  description: privacy.description,
};

export default function PrivacyPage() {
  if (!VISIBILITY.legalPages) notFound();
  return (
    <main className="w-full">
      <HtmlBody html={privacy.bodyHtml} />
    </main>
  );
}

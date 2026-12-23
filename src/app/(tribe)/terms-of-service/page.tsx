import type { Metadata } from "next";
import terms from "@/tribe/content/terms-of-service.json";
import { HtmlBody } from "@/tribe/components/HtmlBody";

export const metadata: Metadata = {
  title: terms.seoTitle,
  description: terms.description,
};

export default function TermsPage() {
  return (
    <main className="w-full pt-28">
      <HtmlBody html={terms.bodyHtml} />
    </main>
  );
}

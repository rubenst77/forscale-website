import type { Metadata } from "next";
import press from "@/tribe/content/press.json";
import { HtmlBody } from "@/tribe/components/HtmlBody";

export const metadata: Metadata = {
  title: press.seoTitle,
  description: press.description,
};

export default function PressPage() {
  return (
    <main className="w-full">
      <HtmlBody html={press.bodyHtml} />
    </main>
  );
}

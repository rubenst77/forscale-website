import type { Metadata } from "next";
import { notFound } from "next/navigation";
import press from "@/tribe/content/press.json";
import { VISIBILITY } from "@/tribe/content/visibility";
import { HtmlBody } from "@/tribe/components/HtmlBody";

export const metadata: Metadata = {
  title: press.seoTitle,
  description: press.description,
};

export default function PressPage() {
  if (!VISIBILITY.press) notFound();
  return (
    <main className="w-full">
      <HtmlBody html={press.bodyHtml} />
    </main>
  );
}

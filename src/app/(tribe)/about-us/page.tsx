import type { Metadata } from "next";
import about from "@/tribe/content/about-us.json";
import { HtmlBody } from "@/tribe/components/HtmlBody";

export const metadata: Metadata = {
  title: about.seoTitle,
  description: about.description,
};

export default function AboutPage() {
  return (
    <main className="w-full">
      <HtmlBody html={about.bodyHtml} />
    </main>
  );
}

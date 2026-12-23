import type { Metadata } from "next";
import careersPage from "@/tribe/content/careers-page.json";
import { HtmlBody } from "@/tribe/components/HtmlBody";

export const metadata: Metadata = {
  title: careersPage.seoTitle,
  description: careersPage.description,
};

export default function CareersPage() {
  return (
    <main className="w-full">
      <HtmlBody html={careersPage.bodyHtml} />
    </main>
  );
}

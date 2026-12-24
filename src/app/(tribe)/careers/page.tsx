import type { Metadata } from "next";
import { notFound } from "next/navigation";
import careersPage from "@/tribe/content/careers-page.json";
import { VISIBILITY } from "@/tribe/content/visibility";
import { HtmlBody } from "@/tribe/components/HtmlBody";

export const metadata: Metadata = {
  title: careersPage.seoTitle,
  description: careersPage.description,
};

export default function CareersPage() {
  if (!VISIBILITY.careers) notFound();
  return (
    <main className="w-full">
      <HtmlBody html={careersPage.bodyHtml} />
    </main>
  );
}

import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { baseMetadata } from "@/lib/base-metadata";
import { isLocale, TRANSLATIONS } from "@/lib/i18n";
import { SiteShell } from "@/views/SiteShell";
import "../globals.css";

export const metadata = baseMetadata;
export const dynamicParams = false;

export function generateStaticParams() {
  return TRANSLATIONS.map((lang) => ({ lang }));
}

export default async function TranslatedLayout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <SiteShell locale={lang}>{children}</SiteShell>;
}

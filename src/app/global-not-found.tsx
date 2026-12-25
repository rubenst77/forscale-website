import type { Metadata } from "next";
import { NotFoundText } from "@/components/NotFoundText";
import { getDictionary } from "@/content/locales";
import { LOCALES, type Locale } from "@/lib/i18n";
import "./globals.css";

export const metadata: Metadata = { title: "404 | ForScale AI", robots: { index: false } };

export default function GlobalNotFound() {
  const texts = Object.fromEntries(LOCALES.map((locale) => [locale, getDictionary(locale).notFound])) as Record<
    Locale,
    ReturnType<typeof getDictionary>["notFound"]
  >;
  return (
    <html lang="en" className="h-full bg-background-primary antialiased" suppressHydrationWarning>
      <body>
        <NotFoundText texts={texts} />
      </body>
    </html>
  );
}

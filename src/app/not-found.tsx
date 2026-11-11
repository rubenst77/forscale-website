import Link from "next/link";
import { LocaleProvider } from "@/components/i18n/LocaleProvider";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { getCopy } from "@/content/locales";
import { getRequestLocale } from "@/lib/i18n/request";
import { pathForLocale } from "@/lib/i18n/paths";

export default async function NotFound() {
  const locale = await getRequestLocale();
  const copy = getCopy(locale);

  return (
    <LocaleProvider copy={copy}>
      <SiteHeader />
      <main
        id="main"
        style={{
          minHeight: "60vh",
          padding: "6rem 1.25rem",
          maxWidth: "40rem",
          margin: "0 auto",
        }}
      >
        <h1 style={{ fontSize: "clamp(2.4rem, 6vw, 4rem)", letterSpacing: "-0.05em", fontWeight: 500 }}>
          {locale === "pt" ? "Página não encontrada" : "Page not found"}
        </h1>
        <p style={{ marginTop: "1rem", color: "var(--ink-soft)" }}>
          {locale === "pt" ? "Este endereço não existe neste site." : "That URL is not on this site."}
        </p>
        <p style={{ marginTop: "1.5rem" }}>
          <Link href={pathForLocale("/", locale)} className="btn btn-book">
            {locale === "pt" ? "Voltar à ForScale" : "Back to ForScale"}
          </Link>
        </p>
      </main>
      <SiteFooter />
    </LocaleProvider>
  );
}

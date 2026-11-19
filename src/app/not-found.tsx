import Link from "next/link";
import { LocaleProvider } from "@/components/i18n/LocaleProvider";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { PtFooter } from "@/components/pt/PtFooter";
import { PtHeader } from "@/components/pt/PtHeader";
import { getCopy } from "@/content/locales";
import { pathForLocale } from "@/lib/i18n/paths";
import { getRequestLocale } from "@/lib/i18n/request";

export default async function NotFound() {
  const locale = await getRequestLocale();
  const home = pathForLocale("/", locale);
  const message = (
    <main id="main" style={{ maxWidth: "40rem", margin: "0 auto", padding: "4.5rem 1.25rem 6rem" }}>
      <h1 style={{ fontSize: "clamp(2.2rem, 5vw, 3.4rem)", letterSpacing: "-0.045em", fontWeight: 540 }}>
        {locale === "pt" ? "Página não encontrada" : "Page not found"}
      </h1>
      <p style={{ marginTop: "1rem", color: "var(--ink-soft)" }}>
        {locale === "pt" ? "Este endereço não existe neste site." : "That URL is not on this site."}
      </p>
      <p style={{ marginTop: "1.5rem" }}>
        <Link href={home} className={locale === "pt" ? "btn btn-meet" : "btn btn-book"}>
          {locale === "pt" ? "Voltar à ForScale" : "Back to ForScale"}
        </Link>
      </p>
    </main>
  );

  if (locale === "pt") {
    return (
      <>
        <PtHeader />
        {message}
        <PtFooter />
      </>
    );
  }

  const copy = getCopy("en");
  return (
    <LocaleProvider copy={copy}>
      <SiteHeader />
      {message}
      <SiteFooter />
    </LocaleProvider>
  );
}

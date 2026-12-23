import { LocaleProvider } from "@/components/i18n/LocaleProvider";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { PtFooter } from "@/components/pt/PtFooter";
import { PtHeader } from "@/components/pt/PtHeader";
import { plex } from "@/components/pt/theme";
import theme from "@/components/pt/theme.module.css";
import { getCopy } from "@/content/locales";
import { getRequestLocale } from "@/lib/i18n/request";

export default async function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getRequestLocale();

  if (locale === "en") {
    const copy = getCopy("en");
    return (
      <LocaleProvider copy={copy}>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </LocaleProvider>
    );
  }

  return (
    <div className={`${plex.variable} ${theme.theme}`}>
      <PtHeader />
      <main id="main">{children}</main>
      <PtFooter />
    </div>
  );
}

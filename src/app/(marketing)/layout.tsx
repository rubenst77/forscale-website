import { LocaleProvider } from "@/components/i18n/LocaleProvider";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { getCopy } from "@/content/locales";
import { getRequestLocale } from "@/lib/i18n/request";

export default async function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const copy = getCopy(await getRequestLocale());

  return (
    <LocaleProvider copy={copy}>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
    </LocaleProvider>
  );
}

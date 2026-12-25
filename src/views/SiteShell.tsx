import type { ReactNode } from "react";
import { preload } from "react-dom";
import { Analytics } from "@vercel/analytics/next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HtmlFade } from "@/components/HtmlFade";
import { JsonLd } from "@/components/JsonLd";
import { OrbitalCanvas } from "@/components/OrbitalCanvas";
import { RouteProgress } from "@/components/RouteProgress";
import { SmoothScroll } from "@/components/SmoothScroll";
import { getDictionary } from "@/content/locales";
import { ARTICLE_SLUGS } from "@/content/news";
import { SITE_INDEXABLE } from "@/lib/constants";
import type { Locale } from "@/lib/i18n";
import { siteJsonLd } from "@/lib/structured-data";

/** The document around every page: language, header, moving figure, and footer. */
export function SiteShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  const t = getDictionary(locale);
  // The two fonts of the first screen start together with the styles.
  for (const font of ["newsreader-light", "figtree"]) {
    preload(`/fonts/${font}.woff2`, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  }
  return (
    <html lang={locale} className="h-full overflow-x-clip bg-background-primary antialiased">
      <body
        className="flex min-h-full flex-col items-center overflow-x-clip"
        suppressHydrationWarning
      >
        <JsonLd data={siteJsonLd(locale)} />
        <div className="flex min-h-full w-full flex-col items-center overflow-x-clip">
          <SmoothScroll />
          <HtmlFade />
          <RouteProgress />
          <Header locale={locale} t={t.nav} articles={ARTICLE_SLUGS} />
          <OrbitalCanvas heading={t.site.heading} sentence={t.site.sentence} />
          <div className="page-transition flex w-full flex-col items-center">{children}</div>
          <Footer locale={locale} t={t} articles={ARTICLE_SLUGS} />
        </div>
        {/* Visit numbers without cookies. Only on forscale.ai. */}
        {SITE_INDEXABLE ? <Analytics /> : null}
      </body>
    </html>
  );
}

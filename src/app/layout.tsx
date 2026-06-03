import type { Metadata } from "next";
import { headers } from "next/headers";
import { getPostJsonLd } from "@/lib/blog/load-post";
import { XLEAD_SITE_URL } from "@/lib/seo/constants";
import { buildSiteJsonLd } from "@/lib/seo/site-json-ld";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(XLEAD_SITE_URL),
  title: {
    default: "XLEAD by ForScale | B2B lead data for outbound teams",
    template: "%s",
  },
  description:
    "XLEAD by ForScale: verified B2B decision-maker contacts, flat monthly pricing, and Excel export. Compare tools and read guides at xlead.app/blog.",
  alternates: {
    canonical: XLEAD_SITE_URL,
  },
  robots: { index: true, follow: true },
};

function getArticleJsonLdFromPath(pathname: string): object | null {
  const match = pathname.match(/^\/blog\/([^/]+)\/?$/);
  if (!match || match[1] === "cluster") return null;
  return getPostJsonLd(match[1]);
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = (await headers()).get("x-pathname") ?? "";
  const siteJsonLd = buildSiteJsonLd();
  const articleJsonLd = getArticleJsonLdFromPath(pathname);

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
        {articleJsonLd ? (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
          />
        ) : null}
      </head>
      <body>{children}</body>
    </html>
  );
}

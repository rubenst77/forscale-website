import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { headers } from "next/headers";
import { getPostJsonLd } from "@/lib/blog/load-post";
import { FORSCALE_SITE_URL } from "@/lib/seo/constants";
import { buildSiteJsonLd } from "@/lib/seo/site-json-ld";
import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(FORSCALE_SITE_URL),
  title: {
    default: "ForScale | AI systems for SMEs",
    template: "%s",
  },
  description:
    "ForScale integrates AI into Odoo, business workflows and intelligent websites for SMEs. Practical systems, not generic consulting.",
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
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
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
      <body className={geistSans.className}>{children}</body>
    </html>
  );
}

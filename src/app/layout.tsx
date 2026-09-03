import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  FORSCALE_OG_IMAGE,
  FORSCALE_SITE_URL,
} from "@/lib/seo/constants";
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
    default: DEFAULT_TITLE,
    template: "%s",
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: "ForScale",
  authors: [{ name: "ForScale", url: FORSCALE_SITE_URL }],
  creator: "ForScale",
  publisher: "ForScale",
  category: "technology",
  keywords: [
    "ForScale",
    "AI for SMEs",
    "Odoo AI",
    "business automation",
    "intelligent websites",
    "data dashboards",
    "XLEAD",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: FORSCALE_SITE_URL,
    siteName: "ForScale",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [FORSCALE_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [FORSCALE_OG_IMAGE.url],
  },
};

export const viewport: Viewport = {
  themeColor: "#151615",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className={geistSans.className}>
        <JsonLd data={buildSiteJsonLd()} />
        {children}
      </body>
    </html>
  );
}

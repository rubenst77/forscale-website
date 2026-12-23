import type { Metadata } from "next";
import type { CSSProperties } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Tribe AI · Enterprise AI that ships, scales, and compounds",
    template: "%s",
  },
  description:
    "Tribe takes enterprise AI from ambition to production. We build AI that ships, scales, and compounds.",
  robots: { index: true, follow: true },
};

const TRIBE_STYLES = [
  "/tribe-mirror/_next/static/chunks/0f9cs5lkvyt7h.css",
  "/tribe-mirror/_next/static/chunks/00p0ur96cdff4.css",
  "/tribe-mirror/_next/static/chunks/05o32dtr_b_bh.css",
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full overflow-x-clip bg-background-primary antialiased"
      data-scroll-behavior="smooth"
    >
      <head>
        {TRIBE_STYLES.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
      </head>
      <body
        className="flex min-h-full flex-col items-center overflow-x-clip"
        style={{ "--announce-offset": "0px" } as CSSProperties}
      >
        {children}
      </body>
    </html>
  );
}
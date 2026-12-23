import type { Metadata } from "next";
import type { CSSProperties } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://forscale.ai"),
  title: {
    default: "Tribe AI · Enterprise AI that ships, scales, and compounds",
    template: "%s",
  },
  description:
    "Tribe takes enterprise AI from ambition to production. We build AI that ships, scales, and compounds.",
  robots: { index: true, follow: true },
  openGraph: {
    images: ["/opengraph.png"],
  },
};

const TRIBE_STYLES = [
  "/tribe/0f9cs5lkvyt7h.css",
  "/tribe/00p0ur96cdff4.css",
  "/tribe/05o32dtr_b_bh.css",
  "/tribe/15mfaofthe1fu.css",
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
    >
      <head>
        {TRIBE_STYLES.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
        <script src="https://fast.wistia.com/player.js" async />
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

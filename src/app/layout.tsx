import type { Metadata } from "next";
import { Inter, Calistoga } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const calistoga = Calistoga({ weight: "400", subsets: ["latin"], variable: "--font-calistoga" });

export const metadata: Metadata = {
  title: "Forscale | Scale Revenue with Autonomous Intelligence",
  description: "Forscale engineers enterprise-grade AI infrastructure that automates lead generation, enriches CRM data, and fills your pipeline.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${calistoga.variable}`}>
        {children}
      </body>
    </html>
  );
}

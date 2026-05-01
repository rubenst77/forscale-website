import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ForScale | AI Lead Systems and XLead",
  description:
    "ForScale builds AI solutions, websites, integrations and XLead, a lead generation system for B2B sales teams.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

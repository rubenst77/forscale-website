import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ForScale | AI systems and XLead",
  description:
    "ForScale cria websites, integrações e sistemas de inteligência artificial. Conhece o XLead, o motor de geração de leads para equipas comerciais.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt">
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";

export const metadata: Metadata = {
  title: "Page not found | ForScale",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main
        id="main"
        style={{
          minHeight: "60vh",
          padding: "6rem 1.25rem",
          maxWidth: "40rem",
          margin: "0 auto",
        }}
      >
        <h1 style={{ fontSize: "clamp(2.4rem, 6vw, 4rem)", letterSpacing: "-0.05em", fontWeight: 500 }}>
          Page not found
        </h1>
        <p style={{ marginTop: "1rem", color: "var(--ink-soft)" }}>
          That URL is not on this site.
        </p>
        <p style={{ marginTop: "1.5rem" }}>
          <Link href="/" className="btn btn-book">
            Back to ForScale
          </Link>
        </p>
      </main>
      <SiteFooter />
    </>
  );
}

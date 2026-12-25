import type { Metadata } from "next";
import { SITE } from "@/tribe/content/site";
import { HomePage } from "@/tribe/pages/HomePage";

export const metadata: Metadata = {
  title: SITE.title,
  description: SITE.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    images: ["/opengraph.png"],
  },
};

export default function Page() {
  return <HomePage />;
}

import type { Metadata } from "next";
import { FORSCALE_SITE_URL } from "./constants";

export function buildPtMetadata(params: {
  title: string;
  description: string;
  path: string;
  index?: boolean;
  image?: string;
}): Metadata {
  const path = params.path.startsWith("/") ? params.path : `/${params.path}`;
  const canonical = `${FORSCALE_SITE_URL}${path === "/" ? "/" : path}`;
  const index = params.index !== false;

  return {
    title: params.title,
    description: params.description,
    alternates: { canonical },
    robots: {
      index,
      follow: index,
      googleBot: { index, follow: index },
    },
    openGraph: {
      type: "website",
      locale: "pt_PT",
      url: canonical,
      siteName: "ForScale",
      title: params.title,
      description: params.description,
      ...(params.image ? { images: [{ url: params.image, alt: "Reunião de trabalho em torno de um portátil" }] } : {}),
    },
  };
}

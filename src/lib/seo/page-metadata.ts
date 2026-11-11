import type { Metadata } from "next";
import { FORSCALE_SITE_URL, XLEAD_SITE_URL } from "./constants";

export function buildForScalePageMetadata(params: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const canonical = `${FORSCALE_SITE_URL}${params.path.startsWith("/") ? params.path : `/${params.path}`}`;

  return {
    title: params.title,
    description: params.description,
    alternates: { canonical },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
    openGraph: {
      type: "website",
      locale: "pt_PT",
      url: canonical,
      siteName: "ForScale",
      title: params.title,
      description: params.description,
    },
  };
}

/** XLEAD blog pages — canonicals stay on xlead.app. */
export function buildPublicPageMetadata(params: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const canonical = `${XLEAD_SITE_URL}${params.path.startsWith("/") ? params.path : `/${params.path}`}`;

  return {
    title: params.title,
    description: params.description,
    alternates: { canonical },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonical,
      siteName: "XLEAD",
      title: params.title,
      description: params.description,
    },
  };
}

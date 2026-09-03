import type { Metadata } from "next";
import { FORSCALE_OG_IMAGE, FORSCALE_SITE_URL, XLEAD_SITE_URL } from "./constants";

const googleBot = {
  index: true,
  follow: true,
  "max-image-preview": "large" as const,
  "max-snippet": -1,
  "max-video-preview": -1,
};

export function buildForScalePageMetadata(params: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}): Metadata {
  const canonical = `${FORSCALE_SITE_URL}${params.path.startsWith("/") ? params.path : `/${params.path}`}`;

  return {
    title: params.title,
    description: params.description,
    keywords: params.keywords,
    alternates: { canonical },
    robots: { index: true, follow: true, googleBot },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonical,
      siteName: "ForScale",
      title: params.title,
      description: params.description,
      images: [FORSCALE_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: params.title,
      description: params.description,
      images: [FORSCALE_OG_IMAGE.url],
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
    robots: { index: true, follow: true, googleBot },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonical,
      siteName: "XLEAD",
      title: params.title,
      description: params.description,
    },
    twitter: {
      card: "summary_large_image",
      title: params.title,
      description: params.description,
    },
  };
}

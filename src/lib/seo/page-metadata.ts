import type { Metadata } from "next";
import { pathForLocale, type Locale } from "@/lib/i18n/paths";
import { FORSCALE_SITE_URL, XLEAD_SITE_URL } from "./constants";

export function buildForScalePageMetadata(params: {
  title: string;
  description: string;
  path: string;
  locale: Locale;
}): Metadata {
  const path = params.path.startsWith("/") ? params.path : `/${params.path}`;
  const canonical = `${FORSCALE_SITE_URL}${path === "/" ? "/" : path}`;
  const enPath = pathForLocale(path, "en");
  const ptPath = pathForLocale(path, "pt");
  const enUrl = `${FORSCALE_SITE_URL}${enPath === "/" ? "/" : enPath}`;
  const ptUrl = `${FORSCALE_SITE_URL}${ptPath}`;

  return {
    title: params.title,
    description: params.description,
    alternates: {
      canonical,
      languages: {
        en: enUrl,
        "pt-PT": ptUrl,
        "x-default": enUrl,
      },
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
    openGraph: {
      type: "website",
      locale: params.locale === "pt" ? "pt_PT" : "en_US",
      alternateLocale: params.locale === "pt" ? ["en_US"] : ["pt_PT"],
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

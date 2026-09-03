import { FORSCALE_SITE_URL } from "./constants";

export type FaqEntry = {
  question: string;
  answer: string;
};

export function buildWebPageJsonLd(params: {
  path: string;
  name: string;
  description: string;
}): object {
  const url = `${FORSCALE_SITE_URL}${params.path === "/" ? "/" : params.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: params.name,
    description: params.description,
    inLanguage: "en",
    isPartOf: { "@id": `${FORSCALE_SITE_URL}/#website` },
    about: { "@id": `${FORSCALE_SITE_URL}/#organization` },
  };
}

export function buildBreadcrumbJsonLd(
  items: { name: string; path: string }[],
): object {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${FORSCALE_SITE_URL}${item.path === "/" ? "/" : item.path}`,
    })),
  };
}

export function buildFaqJsonLd(items: FaqEntry[]): object {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

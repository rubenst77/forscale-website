import type { NewsArticle } from "@/content/news";
import { getDictionary } from "@/content/locales";
import type { WorkProject } from "@/content/work";
import { CONTACT_EMAIL, SITE_URL, XLEAD_URL } from "@/lib/constants";
import { LOCALES, PAGES, type Locale } from "@/lib/i18n";
import { plainText } from "@/lib/text";

const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;
const absolute = (path: string) => `${SITE_URL}${path}`;

function graph(...items: object[]) {
  return { "@context": "https://schema.org", "@graph": items };
}

function breadcrumb(trail: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  };
}

/** Who ForScale is and what it offers. On every page. */
export function siteJsonLd(locale: Locale) {
  const t = getDictionary(locale);
  const { marketing, operations, tools } = t.home.model;
  return graph(
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "ForScale",
      alternateName: "ForScale AI",
      legalName: "ForScale Technologies, LDA",
      url: SITE_URL,
      logo: absolute("/brand/symbol.png"),
      email: CONTACT_EMAIL,
      description: t.site.description,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Avenida do Bairro, 219",
        postalCode: "4475-111",
        addressLocality: "Maia",
        addressCountry: "PT",
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: CONTACT_EMAIL,
        url: absolute(PAGES.contact[locale]),
        availableLanguage: [...LOCALES],
      },
      brand: { "@type": "Brand", name: "XLead", url: XLEAD_URL },
      makesOffer: [marketing, operations, tools].map((service) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: service.title, description: service.body, provider: { "@id": ORG_ID } },
      })),
    },
    {
      "@type": "WebSite",
      "@id": SITE_ID,
      url: SITE_URL,
      name: "ForScale AI",
      inLanguage: [...LOCALES],
      publisher: { "@id": ORG_ID },
    },
  );
}

export function articleJsonLd(article: NewsArticle, locale: Locale) {
  const t = getDictionary(locale);
  const url = absolute(article.href);
  const items: object[] = [
    {
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      headline: article.title,
      description: article.seoDescription,
      image: [absolute(article.ogImage), absolute(article.image)],
      datePublished: article.dateISO,
      dateModified: article.modifiedISO,
      author: {
        "@type": "Person",
        name: article.author,
        jobTitle: t.news.role,
        description: t.news.bio,
        worksFor: { "@id": ORG_ID },
      },
      publisher: { "@id": ORG_ID },
      isPartOf: { "@id": SITE_ID },
      mainEntityOfPage: url,
      articleSection: article.category,
      keywords: article.keywords.join(", "),
      inLanguage: locale,
    },
    breadcrumb([
      { name: "ForScale", path: PAGES.home[locale] },
      { name: t.news.title, path: PAGES.news[locale] },
      { name: article.title, path: article.href },
    ]),
  ];
  if (article.faq.length) {
    items.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: article.faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: plainText(item.answer) },
      })),
    });
  }
  return graph(...items);
}

export function workListJsonLd(work: WorkProject[], locale: Locale) {
  const t = getDictionary(locale);
  const url = absolute(PAGES.work[locale]);
  return graph(
    {
      "@type": "CollectionPage",
      "@id": `${url}#page`,
      url,
      name: t.work.title,
      description: t.work.description,
      inLanguage: locale,
      isPartOf: { "@id": SITE_ID },
      about: { "@id": ORG_ID },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: work.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: project.title,
          url: absolute(project.path),
        })),
      },
    },
    breadcrumb([
      { name: "ForScale", path: PAGES.home[locale] },
      { name: t.work.title, path: PAGES.work[locale] },
    ]),
  );
}

export function projectJsonLd(project: WorkProject, locale: Locale) {
  const t = getDictionary(locale);
  const url = absolute(project.path);
  return graph(
    {
      "@type": "Article",
      "@id": `${url}#article`,
      headline: project.title,
      description: project.seoDescription,
      image: [absolute(project.ogImage)],
      author: { "@id": ORG_ID },
      publisher: { "@id": ORG_ID },
      isPartOf: { "@id": SITE_ID },
      mainEntityOfPage: url,
      about: project.slug === "xlead" ? { "@type": "Brand", name: "XLead", url: XLEAD_URL } : { "@type": "Organization", name: project.client },
      inLanguage: locale,
    },
    breadcrumb([
      { name: "ForScale", path: PAGES.home[locale] },
      { name: t.work.title, path: PAGES.work[locale] },
      { name: project.title, path: project.path },
    ]),
  );
}

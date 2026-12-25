import { FORSCALE_SITE_URL } from "@/lib/seo/constants";
import type { NewsArticle } from "@/tribe/content/news";
import { CONTACT_EMAIL } from "@/tribe/content/booking";
import { SITE } from "@/tribe/content/site";
import { WORK, WORK_LISTING, type WorkProject } from "@/tribe/content/work";

const ORG_ID = `${FORSCALE_SITE_URL}/#organization`;
const SITE_ID = `${FORSCALE_SITE_URL}/#website`;

function plain(markdown: string) {
  return markdown
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: "ForScale",
        alternateName: "ForScale AI",
        legalName: "ForScale Technologies, LDA",
        url: FORSCALE_SITE_URL,
        logo: `${FORSCALE_SITE_URL}/brand/symbol.png`,
        email: CONTACT_EMAIL,
        description: SITE.description,
        brand: { "@type": "Brand", name: "XLead", url: "https://xlead.app" },
      },
      {
        "@type": "WebSite",
        "@id": SITE_ID,
        url: FORSCALE_SITE_URL,
        name: "ForScale AI",
        inLanguage: "en",
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

export function articleJsonLd(article: NewsArticle) {
  const url = `${FORSCALE_SITE_URL}${article.href}`;
  const graph: object[] = [
    {
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      headline: article.title,
      description: article.description,
      image: [`${FORSCALE_SITE_URL}${article.ogImage}`, `${FORSCALE_SITE_URL}${article.image}`],
      datePublished: article.dateISO,
      dateModified: article.modifiedISO,
      author: {
        "@type": "Person",
        name: article.writer.name,
        jobTitle: article.writer.role,
        description: article.writer.bio,
        worksFor: { "@id": ORG_ID },
      },
      publisher: { "@id": ORG_ID },
      isPartOf: { "@id": SITE_ID },
      mainEntityOfPage: url,
      articleSection: article.category,
      keywords: article.keywords.join(", "),
      inLanguage: "en",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${FORSCALE_SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "News", item: `${FORSCALE_SITE_URL}/articles` },
        { "@type": "ListItem", position: 3, name: article.title, item: url },
      ],
    },
  ];
  if (article.faq.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: article.faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: plain(item.answer) },
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

function breadcrumb(trail: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${FORSCALE_SITE_URL}${item.path}`,
    })),
  };
}

export function workListJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${FORSCALE_SITE_URL}/case-studies#page`,
        url: `${FORSCALE_SITE_URL}/case-studies`,
        name: WORK_LISTING.title,
        description: WORK_LISTING.description,
        isPartOf: { "@id": SITE_ID },
        about: { "@id": ORG_ID },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: WORK.map((project, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: project.title,
            url: `${FORSCALE_SITE_URL}${project.href}`,
          })),
        },
      },
      breadcrumb([
        { name: "Home", path: "/" },
        { name: WORK_LISTING.title, path: "/case-studies" },
      ]),
    ],
  };
}

export function projectJsonLd(project: WorkProject) {
  const url = `${FORSCALE_SITE_URL}${project.href}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: project.title,
        description: project.seoDescription,
        image: [`${FORSCALE_SITE_URL}/work/${project.slug}-og.jpg`],
        author: { "@id": ORG_ID },
        publisher: { "@id": ORG_ID },
        isPartOf: { "@id": SITE_ID },
        mainEntityOfPage: url,
        about: project.slug === "xlead" ? { "@type": "Brand", name: "XLead", url: "https://xlead.app" } : { "@type": "Organization", name: project.client },
        inLanguage: "en",
      },
      breadcrumb([
        { name: "Home", path: "/" },
        { name: WORK_LISTING.title, path: "/case-studies" },
        { name: project.title, path: project.href },
      ]),
    ],
  };
}

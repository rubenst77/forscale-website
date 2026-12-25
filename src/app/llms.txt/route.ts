import { getDictionary } from "@/content/locales";
import { getNews } from "@/content/news";
import { getWork } from "@/content/work";
import { SITE_URL } from "@/lib/constants";
import { LANGUAGE_NAMES, PAGES, TRANSLATIONS } from "@/lib/i18n";

export const dynamic = "force-static";

/** A short map of the website for AI assistants (https://llmstxt.org). */
export function GET() {
  const t = getDictionary("en");
  const { marketing, operations, tools } = t.home.model;
  const lines = [
    "# ForScale AI",
    "",
    `> ${t.site.description}`,
    "",
    "ForScale Technologies, LDA is a company from Portugal that works with clients in several countries, from Brazil to the rest of Europe.",
    "",
    "## Services",
    ...[marketing, operations, tools].map((service) => `- ${service.title}: ${service.body}`),
    "",
    "## Pages",
    `- [Home](${SITE_URL}/)`,
    `- [${t.nav.about}](${SITE_URL}${PAGES.about.en}): ${t.about.description}`,
    `- [${t.work.title}](${SITE_URL}${PAGES.work.en}): ${t.work.description}`,
    `- [${t.nav.news}](${SITE_URL}${PAGES.news.en}): ${t.news.description}`,
    `- [Contact and free consultation](${SITE_URL}${PAGES.contact.en}): ${t.contact.description}`,
    "- [XLead by ForScale](https://xlead.app): find and contact B2B decision-makers",
    "",
    "## Projects",
    ...getWork("en").map((project) => `- [${project.title}](${SITE_URL}${project.path}): ${project.seoDescription}`),
    "",
    "## Articles",
    ...getNews("en").map((item) => `- [${item.title}](${SITE_URL}${item.href}): ${item.description}`),
    "",
    "## Other languages",
    ...TRANSLATIONS.map((locale) => `- [${LANGUAGE_NAMES[locale]}](${SITE_URL}${PAGES.home[locale]}): ${getDictionary(locale).site.description}`),
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}

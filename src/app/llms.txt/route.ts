import { FORSCALE_SITE_URL } from "@/lib/seo/constants";
import { getNews } from "@/tribe/content/news";
import { WORK } from "@/tribe/content/work";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    "# ForScale AI",
    "",
    "> ForScale builds AI agents and automations that run your daily workflows. Book a free AI consultation.",
    "",
    "## Pages",
    `- [Home](${FORSCALE_SITE_URL}/)`,
    `- [About us](${FORSCALE_SITE_URL}/about-us)`,
    `- [Our work](${FORSCALE_SITE_URL}/case-studies)`,
    `- [News](${FORSCALE_SITE_URL}/articles)`,
    `- [Contact and free consultation](${FORSCALE_SITE_URL}/contact)`,
    "- [XLead by ForScale](https://xlead.app): find and contact B2B decision-makers",
    "",
    "## Projects",
    ...WORK.map((project) => `- [${project.title}](${FORSCALE_SITE_URL}${project.href}): ${project.seoDescription}`),
    "",
    "## Articles",
    ...getNews().map((item) => `- [${item.title}](${FORSCALE_SITE_URL}${item.href}): ${item.description}`),
    "",
    "## Contact API",
    `- POST ${FORSCALE_SITE_URL}/api/contacto`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}

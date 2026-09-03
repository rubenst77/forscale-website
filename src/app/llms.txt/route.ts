import { CONTACT_EMAIL } from "@/config/booking";
import { getPublishableArticles } from "@/lib/blog/registry";
import { FORSCALE_SITE_URL, XLEAD_SITE_URL } from "@/lib/seo/constants";

export const dynamic = "force-static";

export function GET() {
  const posts = getPublishableArticles();

  const lines = [
    "# ForScale",
    "",
    "> ForScale integrates AI into Odoo, business workflows and intelligent websites for SMEs.",
    "",
    "## Primary pages",
    `- [ForScale](${FORSCALE_SITE_URL}): AI systems for SMEs. Odoo, automation, intelligent websites.`,
    `- [Book a consultation](${FORSCALE_SITE_URL}/book): Free consultation to review systems and workflows.`,
    `- [FAQ](${FORSCALE_SITE_URL}/#faq): What ForScale builds, Odoo vs other stacks, XLEAD, and how consultations work.`,
    `- [XLEAD by ForScale](${XLEAD_SITE_URL}): B2B lead data product. Verified contacts, flat monthly pricing, Excel export.`,
    `- [XLEAD blog](${XLEAD_SITE_URL}/blog): Comparisons, Apollo alternatives, and B2B data sourcing guides.`,
    "",
    "## Comparison and research articles (XLEAD)",
    "",
  ];

  for (const post of posts) {
    const excerpt = post.excerpt ? `. ${post.excerpt}` : "";
    lines.push(`- [${post.title}](${XLEAD_SITE_URL}/blog/${post.slug})${excerpt}`);
  }

  lines.push(
    "",
    "## Contact",
    "- Company: ForScale Technologies, LDA (Portugal)",
    `- Website: ${FORSCALE_SITE_URL}`,
    `- Product: ${XLEAD_SITE_URL}`,
    `- Email: ${CONTACT_EMAIL}`,
    "",
    "## Sitemap",
    `${FORSCALE_SITE_URL}/sitemap.xml`,
  );

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}

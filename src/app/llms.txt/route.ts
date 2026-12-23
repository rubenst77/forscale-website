import { FORSCALE_SITE_URL } from "@/lib/seo/constants";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    "# Tribe AI",
    "",
    "> Tribe takes enterprise AI from ambition to production. We build AI that ships, scales, and compounds.",
    "",
    "## Pages",
    `- [Home](${FORSCALE_SITE_URL}/)`,
    `- [About](${FORSCALE_SITE_URL}/about-us)`,
    `- [Work](${FORSCALE_SITE_URL}/case-studies)`,
    `- [Insights](${FORSCALE_SITE_URL}/articles)`,
    `- [Newsroom](${FORSCALE_SITE_URL}/newsroom)`,
    `- [Careers](${FORSCALE_SITE_URL}/careers)`,
    `- [Contact](${FORSCALE_SITE_URL}/contact)`,
    `- [Press](${FORSCALE_SITE_URL}/press)`,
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

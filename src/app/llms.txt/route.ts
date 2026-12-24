import { FORSCALE_SITE_URL } from "@/lib/seo/constants";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    "# ForScale AI",
    "",
    "> ForScale takes AI from idea to daily use. We build AI that ships, scales, and compounds.",
    "",
    "## Pages",
    `- [Home](${FORSCALE_SITE_URL}/)`,
    `- [About](${FORSCALE_SITE_URL}/about-us)`,
    `- [Insights](${FORSCALE_SITE_URL}/articles)`,
    `- [Contact](${FORSCALE_SITE_URL}/contact)`,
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

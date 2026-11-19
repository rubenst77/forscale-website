import { CONTACT_EMAIL } from "@/config/booking";
import { getPublishableArticles } from "@/lib/blog/registry";
import { FORSCALE_SITE_URL, XLEAD_SITE_URL } from "@/lib/seo/constants";

export const dynamic = "force-static";

export function GET() {
  const posts = getPublishableArticles();
  const lines = [
    "# ForScale",
    "",
    "> A ForScale desenvolve soluções comerciais, automações com inteligência artificial e websites e aplicações para empresas.",
    "",
    "## Páginas principais",
    `- [ForScale](${FORSCALE_SITE_URL}/): Inteligência artificial e tecnologia para empresas. Português de Portugal.`,
    `- [Comercial](${FORSCALE_SITE_URL}/solucoes/comercial): Prospeção e desenvolvimento comercial. A XLead é apresentada nesta página.`,
    `- [Eficiência operacional](${FORSCALE_SITE_URL}/solucoes/eficiencia-operacional): Automação e agentes de IA.`,
    `- [Presença digital e aplicações](${FORSCALE_SITE_URL}/solucoes/presenca-digital-aplicacoes): Websites e aplicações.`,
    `- [Exemplos](${FORSCALE_SITE_URL}/exemplos): Demonstrações com dados fictícios.`,
    `- [Portefólio](${FORSCALE_SITE_URL}/portfolio): Projetos autorizados.`,
    `- [Quem somos](${FORSCALE_SITE_URL}/quem-somos): Percurso desde 2023.`,
    `- [Artigos](${FORSCALE_SITE_URL}/artigos): Guias da ForScale.`,
    `- [Agendar reunião](${FORSCALE_SITE_URL}/book): Conversa de 30 minutos ou mensagem.`,
    `- [English edition](${FORSCALE_SITE_URL}/en): Previous English homepage.`,
    "",
    "## XLEAD",
    `- [XLEAD by ForScale](${XLEAD_SITE_URL}): produto de prospeção B2B, distinto das páginas institucionais.`,
    `- [Blog XLEAD](${XLEAD_SITE_URL}/blog): comparações e guias de dados B2B. No domínio ForScale estes artigos estão em /blog.`,
    "",
  ];

  for (const post of posts) {
    const excerpt = post.excerpt ? `. ${post.excerpt}` : "";
    lines.push(`- [${post.title}](${XLEAD_SITE_URL}/blog/${post.slug})${excerpt}`);
  }

  lines.push(
    "",
    "## Contacto",
    "- Empresa: ForScale Technologies, LDA (Portugal)",
    `- Website: ${FORSCALE_SITE_URL}`,
    `- Produto: ${XLEAD_SITE_URL}`,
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

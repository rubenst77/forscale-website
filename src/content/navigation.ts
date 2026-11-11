import { hasCaseStudies } from "@/content/work";
import { product } from "@/content/company";

export type NavLink = {
  href: string;
  label: string;
  description?: string;
  external?: boolean;
};

export const solutionLinks: NavLink[] = [
  {
    href: "/#ai",
    label: "Integrações e aplicações",
    description: "Ferramentas e informação ajustadas ao seu processo.",
  },
  {
    href: "/#data",
    label: "Dados e dashboards",
    description: "Indicadores com fontes e regras de atualização claras.",
  },
  {
    href: "/#automation",
    label: "Automação de processos",
    description: "Ligar etapas repetitivas com exceções identificadas.",
  },
  {
    href: "/#websites",
    label: "Websites e contacto",
    description: "Informação e percurso de pedido adequados ao negócio.",
  },
];

export const primaryNav: NavLink[] = [
  { href: "/#odoo", label: "Odoo + AI" },
  { href: product.url, label: "XLead", external: true },
  { href: "/blog", label: "Blog XLead" },
  ...(hasCaseStudies() ? [{ href: "/work", label: "Projetos" }] : []),
];

export const headerNav: NavLink[] = [
  { href: "/#solutions", label: "Serviços" },
  { href: "/#demonstracoes", label: "Exemplos" },
  { href: "/#como-trabalhamos", label: "Como trabalhamos" },
  { href: product.url, label: "XLead", external: true },
];

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Soluções",
    links: [{ href: "/#solutions", label: "Visão geral" }, ...solutionLinks],
  },
  {
    title: "Produto",
    links: [
      { href: "/#xlead", label: "XLead by ForScale" },
      { href: product.url, label: "Abrir XLead", external: true },
      { href: "/blog", label: "Blog XLead" },
    ],
  },
  {
    title: "Empresa",
    links: [
      { href: "/#odoo", label: "Odoo + AI" },
      { href: "/book", label: "Contacto" },
      ...(hasCaseStudies() ? [{ href: "/work", label: "Projetos" }] : []),
    ],
  },
];

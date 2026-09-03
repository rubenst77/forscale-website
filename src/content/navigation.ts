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
    label: "AI Integration",
    description: "AI connected to the software and data you already use.",
  },
  {
    href: "/#data",
    label: "Data & Dashboards",
    description: "Structured data and dashboards built around your business.",
  },
  {
    href: "/#automation",
    label: "Automation",
    description: "Connect systems and automate repetitive processes.",
  },
  {
    href: "/#websites",
    label: "Intelligent Websites",
    description: "Sites that qualify visitors and connect to the business.",
  },
];

export const primaryNav: NavLink[] = [
  { href: "/#odoo", label: "Odoo + AI" },
  { href: product.url, label: "XLead", external: true },
  { href: "/blog", label: "Blog" },
  ...(hasCaseStudies() ? [{ href: "/work", label: "Work" }] : []),
];

export const headerNav: NavLink[] = [
  { href: "/#solutions", label: "Solutions" },
  ...primaryNav,
];

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Solutions",
    links: [{ href: "/#solutions", label: "Overview" }, ...solutionLinks],
  },
  {
    title: "Product",
    links: [
      { href: "/#xlead", label: "XLead by ForScale" },
      { href: product.url, label: "Open XLead", external: true },
      { href: "/blog", label: "Blog" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/#odoo", label: "Odoo + AI" },
      { href: "/#faq", label: "FAQ" },
      { href: "/book", label: "Contact" },
      ...(hasCaseStudies() ? [{ href: "/work", label: "Work" }] : []),
    ],
  },
];

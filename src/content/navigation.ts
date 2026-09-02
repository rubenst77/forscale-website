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
    href: "/#odoo",
    label: "AI + Odoo",
    description: "Put AI inside the processes you already run in Odoo.",
  },
  {
    href: "/#automation",
    label: "AI Automation",
    description: "Connect email, calendars, documents and workflows.",
  },
  {
    href: "/#websites",
    label: "Intelligent Websites",
    description: "Sites that qualify visitors and connect to the business.",
  },
];

export const primaryNav: NavLink[] = [
  { href: "/#xlead", label: "XLead" },
  { href: "/#process", label: "How we work" },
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
      { href: "/#process", label: "How we work" },
      { href: "/book", label: "Contact" },
      ...(hasCaseStudies() ? [{ href: "/work", label: "Work" }] : []),
    ],
  },
];

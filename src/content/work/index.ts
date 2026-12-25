import { PAGES, type Locale } from "@/lib/i18n";
import { en } from "@/content/work/en";
import { es } from "@/content/work/es";
import { fr } from "@/content/work/fr";
import { pt } from "@/content/work/pt";
import type { WorkText } from "@/content/work/types";

const FAS_LOGO = { src: "/work/logo-fas-tech.svg", width: 204, height: 60 };
const XLEAD_LOGO = { src: "/work/logo-xlead.svg", width: 389, height: 132 };

/** What does not change with the language. The order here is the order on the page, and the first one is the wide card. */
const PROJECTS = [
  { slug: "xlead", logo: XLEAD_LOGO, href: "https://xlead.app", localCard: true },
  { slug: "fas-technology-website", logo: FAS_LOGO, href: "https://www.fas-tech.us/", localCard: false },
  { slug: "fas-technology-marketing-automation", logo: FAS_LOGO, href: null, localCard: false },
  { slug: "fas-technology-ai-agents", logo: FAS_LOGO, href: null, localCard: true },
];

const TEXTS: Record<Locale, WorkText[]> = { en, pt, fr, es };

export type WorkProject = Omit<WorkText, "link"> & {
  path: string;
  logo: { src: string; width: number; height: number };
  /** Drawing at the top of the project page. */
  art: string;
  cardImage: string;
  ogImage: string;
  link: { label: string; href: string } | null;
};

export const PROJECT_SLUGS = PROJECTS.map((project) => project.slug);

export function getWork(locale: Locale): WorkProject[] {
  return PROJECTS.map((project) => {
    const text = TEXTS[locale].find((item) => item.slug === project.slug);
    if (!text) throw new Error(`Missing ${locale} text for the project ${project.slug}`);
    return {
      ...text,
      path: `${PAGES.work[locale]}/${project.slug}`,
      logo: project.logo,
      art: `/work/${project.slug}.svg`,
      cardImage: `/work/${project.slug}-card${project.localCard && locale !== "en" ? `-${locale}` : ""}.webp`,
      ogImage: `/og/${locale}/${project.slug}.jpg`,
      link: text.link && project.href ? { label: text.link, href: project.href } : null,
    };
  });
}

export function getProject(slug: string, locale: Locale) {
  return getWork(locale).find((project) => project.slug === slug);
}

import type { Metadata } from "next";
import { getLegal } from "@/content/legal";
import { getDictionary } from "@/content/locales";
import { getNews, getNewsArticle } from "@/content/news";
import { getProject, getWork, PROJECT_SLUGS } from "@/content/work";
import { PAGES, type Locale, type PageKey } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

/** A page of the site, in any language. English has a folder per page in app/(en), the other languages share app/[lang]. */
export type Route = { page: PageKey } | { page: "project" | "article"; slug: string };

/** Finds the page behind an address such as /pt/projetos/xlead. */
export function findRoute(path: string, locale: Locale): Route | null {
  for (const [page, paths] of Object.entries(PAGES)) {
    if (paths[locale] === path) return { page: page as PageKey };
  }
  const slug = path.slice(path.lastIndexOf("/") + 1);
  if (path === `${PAGES.work[locale]}/${slug}` && PROJECT_SLUGS.includes(slug)) return { page: "project", slug };
  if (path === `${PAGES.news[locale]}/${slug}` && getNewsArticle(slug, locale)) return { page: "article", slug };
  return null;
}

/** Every address in one language. */
export function allPaths(locale: Locale): string[] {
  return [
    ...Object.values(PAGES).map((paths) => paths[locale]),
    ...getWork(locale).map((project) => project.path),
    ...getNews(locale).map((article) => article.href),
  ];
}

/** Google cuts titles after about 60 characters, so the long ones go without the name. */
function withBrand(title: string) {
  const full = `${title} | ForScale AI`;
  return full.length <= 65 ? full : title;
}

export function routeMetadata(route: Route, locale: Locale): Metadata {
  const t = getDictionary(locale);
  switch (route.page) {
    case "home":
      return pageMetadata({ locale, path: PAGES.home[locale], title: t.site.title, description: t.site.description });
    case "about":
      return pageMetadata({ locale, path: PAGES.about[locale], title: t.about.seoTitle, description: t.about.description });
    case "work":
      return pageMetadata({ locale, path: PAGES.work[locale], title: t.work.seoTitle, description: t.work.description });
    case "news":
      return pageMetadata({ locale, path: PAGES.news[locale], title: t.news.seoTitle, description: t.news.description });
    case "contact":
      return pageMetadata({ locale, path: PAGES.contact[locale], title: t.contact.seoTitle, description: t.contact.description });
    case "privacy":
    case "terms": {
      const legal = getLegal(route.page, locale);
      return pageMetadata({ locale, path: PAGES[route.page][locale], title: withBrand(legal.title), description: legal.description });
    }
    case "project": {
      const project = getProject(route.slug, locale);
      if (!project) return {};
      return pageMetadata({
        locale,
        path: project.path,
        title: withBrand(project.seoTitle),
        description: project.seoDescription,
        image: project.ogImage,
        imageAlt: project.title,
      });
    }
    case "article": {
      const article = getNewsArticle(route.slug, locale);
      if (!article) return {};
      return pageMetadata({
        locale,
        path: article.href,
        title: withBrand(article.seoTitle),
        description: article.seoDescription,
        image: article.ogImage,
        imageAlt: article.title,
        keywords: article.keywords,
        article: { published: article.dateISO, modified: article.modifiedISO, author: article.author },
      });
    }
  }
}

/** Loads only the code of the page that was asked for. */
export async function RouteView({ route, locale }: { route: Route; locale: Locale }) {
  const t = getDictionary(locale);
  switch (route.page) {
    case "home": {
      const { HomePage } = await import("@/views/HomePage");
      return <HomePage locale={locale} t={t.home} site={t.site} booking={t.booking} />;
    }
    case "about": {
      const { AboutPage } = await import("@/views/AboutPage");
      return <AboutPage locale={locale} />;
    }
    case "work": {
      const { WorkPage } = await import("@/views/WorkPage");
      return <WorkPage locale={locale} />;
    }
    case "news": {
      const { ArticlesListing } = await import("@/components/ArticlesListing");
      return <ArticlesListing articles={getNews(locale)} t={t.news} />;
    }
    case "contact": {
      const { ContactPage } = await import("@/views/ContactPage");
      return <ContactPage locale={locale} />;
    }
    case "privacy":
    case "terms": {
      const { LegalPage } = await import("@/views/LegalPage");
      return <LegalPage locale={locale} name={route.page} />;
    }
    case "project": {
      const { ProjectPage } = await import("@/views/ProjectPage");
      return <ProjectPage locale={locale} slug={route.slug} />;
    }
    case "article": {
      const { ArticlePage } = await import("@/views/ArticlePage");
      return <ArticlePage locale={locale} slug={route.slug} />;
    }
  }
}

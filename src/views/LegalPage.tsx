import { ArticleBody } from "@/components/ArticleBody";
import { getLegal, type LegalKey } from "@/content/legal";
import { getDictionary } from "@/content/locales";
import type { Locale } from "@/lib/i18n";

export function LegalPage({ locale, name }: { locale: Locale; name: LegalKey }) {
  const legal = getLegal(name, locale);
  return (
    <main className="w-full">
      <section className="legal container mx-auto px-5 lg:px-10">
        <header>
          <h1 className="text-balance font-serif text-4xl font-light leading-[1.2] lg:text-6xl">{legal.title}</h1>
          <p>
            {getDictionary(locale).legal.updated} <time dateTime={legal.updatedISO}>{legal.updated}</time>
          </p>
        </header>
        <article className="news-prose legal-prose">
          <ArticleBody markdown={legal.body} locale={locale} />
        </article>
      </section>
    </main>
  );
}

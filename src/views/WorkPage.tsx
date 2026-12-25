import { FadeChars } from "@/components/FadeChars";
import { JsonLd } from "@/components/JsonLd";
import { WorkCard } from "@/components/WorkCard";
import { getDictionary } from "@/content/locales";
import { getWork } from "@/content/work";
import type { Locale } from "@/lib/i18n";
import { workListJsonLd } from "@/lib/structured-data";

export function WorkPage({ locale }: { locale: Locale }) {
  const { work: t } = getDictionary(locale);
  const work = getWork(locale);
  const [first, ...rest] = work;
  return (
    <main className="w-full">
      <JsonLd data={workListJsonLd(work, locale)} />
      <section className="container mx-auto flex max-w-4xl flex-col items-center gap-6 px-5 pt-[160px] pb-16 text-center lg:px-10">
        <p className="font-caption text-xs uppercase tracking-wider">{t.title}</p>
        <FadeChars
          as="h1"
          introOnMount
          text={t.heading}
          className="text-balance font-serif text-4xl font-light leading-[1.2] lg:text-6xl"
        />
      </section>
      <section className="work-list container mx-auto px-5 lg:px-10">
        <WorkCard project={first} wide />
        {rest.map((project) => (
          <WorkCard key={project.slug} project={project} />
        ))}
      </section>
    </main>
  );
}

import { FadeChars } from "@/tribe/components/FadeChars";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="container mx-auto flex min-h-[70vh] flex-col justify-end gap-6 px-5 pt-40 pb-16 lg:px-10">
      <FadeChars
        as="p"
        introOnMount
        text={eyebrow}
        className="font-caption text-xs uppercase tracking-wider"
      />
      <FadeChars
        as="h1"
        introOnMount
        text={title}
        className="max-w-4xl text-balance font-serif text-4xl font-light leading-[1.15] lg:text-6xl"
      />
      {description ? (
        <p className="max-w-xl text-lg font-light leading-relaxed text-foreground-primary/70">{description}</p>
      ) : null}
    </section>
  );
}

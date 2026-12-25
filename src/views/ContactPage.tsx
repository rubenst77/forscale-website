import { Button } from "@/components/Button";
import { ContactForm } from "@/components/ContactForm";
import { FadeChars } from "@/components/FadeChars";
import { getDictionary } from "@/content/locales";
import { CALENDAR_URL, CONTACT_EMAIL } from "@/lib/constants";
import type { Locale } from "@/lib/i18n";

export function ContactPage({ locale }: { locale: Locale }) {
  const { contact: t } = getDictionary(locale);
  return (
    <main className="w-full">
      <section className="contact container mx-auto px-5 lg:px-10">
        <div className="contact-intro">
          <FadeChars as="p" introOnMount text={t.eyebrow} className="font-caption text-xs uppercase tracking-wider" />
          <FadeChars
            as="h1"
            introOnMount
            text={t.title}
            className="text-balance font-serif text-4xl font-light leading-[1.2] text-foreground-primary lg:text-6xl"
          />
          <FadeChars
            as="p"
            introOnMount
            variant="body"
            colorFlash
            text={t.lead}
            className="text-pretty font-sans text-lg font-light leading-relaxed text-foreground-primary/70"
          />
          <div className="contact-meeting rise-in" style={{ animationDelay: "0.15s" }}>
            <h2 className="font-serif text-3xl font-light">{t.meetingTitle}</h2>
            <p>{t.meetingBody}</p>
            <Button href={CALENDAR_URL} variant="light">
              {t.meetingButton}
            </Button>
          </div>
          <div className="contact-email rise-in" style={{ animationDelay: "0.25s" }}>
            <span>{t.preferEmail}</span>
            <a href={`mailto:${CONTACT_EMAIL}`} className="mail-link font-serif text-2xl font-light lg:text-3xl">
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
        <div className="contact-card rise-in" style={{ animationDelay: "0.3s" }}>
          <h2 className="font-serif text-3xl font-light">{t.formTitle}</h2>
          <ContactForm locale={locale} t={t.form} />
        </div>
      </section>
    </main>
  );
}

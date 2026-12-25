import type { Metadata } from "next";
import { ContactForm } from "@/tribe/components/ContactForm";
import { FadeChars } from "@/tribe/components/FadeChars";
import { TribeButton } from "@/tribe/components/TribeButton";
import { CALENDAR_URL, CONTACT_EMAIL } from "@/tribe/content/booking";

const title = "Contact us and book a free AI consultation | ForScale AI";
const description =
  "Book a free 30 minute meeting with ForScale, write to admin@forscale.ai, or send us a message. We tell you what AI can do for your company.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  openGraph: { type: "website", url: "/contact", siteName: "ForScale AI", title, description, images: ["/opengraph.png"] },
};

export default function ContactPage() {
  return (
    <main className="w-full">
      <section className="contact container mx-auto px-5 lg:px-10">
        <div className="contact-intro">
          <FadeChars as="p" introOnMount text="Contact us" className="font-caption text-xs uppercase tracking-wider" />
          <FadeChars
            as="h1"
            introOnMount
            text="Let's talk about your company."
            className="text-balance font-serif text-4xl font-light leading-[1.2] text-foreground-primary lg:text-6xl"
          />
          <FadeChars
            as="p"
            introOnMount
            variant="body"
            colorFlash
            text="Book a meeting, write to us, or send a message. Choose whatever is easiest for you."
            className="text-pretty font-sans text-lg font-light leading-relaxed text-foreground-primary/70"
          />
          <div className="contact-meeting rise-in" style={{ animationDelay: "0.15s" }}>
            <h2 className="font-serif text-3xl font-light">Free AI consultation</h2>
            <p>
              30 minutes on Google Meet. Show us how your company works, and we&apos;ll tell you what can be automated and where to start.
            </p>
            <TribeButton href={CALENDAR_URL} variant="light">
              Book a free meeting
            </TribeButton>
          </div>
          <div className="contact-email rise-in" style={{ animationDelay: "0.25s" }}>
            <span>Prefer email?</span>
            <a href={`mailto:${CONTACT_EMAIL}`} className="mail-link font-serif text-2xl font-light lg:text-3xl">
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
        <div className="contact-card rise-in" style={{ animationDelay: "0.3s" }}>
          <h2 className="font-serif text-3xl font-light">Send us a message</h2>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}

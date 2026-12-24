import type { Metadata } from "next";
import { ContactForm } from "@/tribe/components/ContactForm";
import { FadeChars } from "@/tribe/components/FadeChars";

export const metadata: Metadata = {
  title: "Contact | ForScale AI",
  description: "Start a conversation with ForScale AI.",
};

export default function ContactPage() {
  return (
    <main className="w-full">
      <section className="relative container mx-auto flex flex-col gap-12 px-5 pt-[170px] pb-28 lg:flex-row lg:items-center lg:gap-8 lg:px-10">
        <div className="relative z-10 flex flex-col gap-6 lg:w-1/2">
          <FadeChars
            as="p"
            introOnMount
            text="Start a conversation"
            className="font-caption text-xs uppercase tracking-wider"
          />
          <FadeChars
            as="h1"
            introOnMount
            text="Tell us where you're headed."
            className="max-w-[70%] text-balance font-serif text-4xl font-light leading-[1.2] text-foreground-primary lg:text-6xl"
          />
          <FadeChars
            as="p"
            introOnMount
            variant="body"
            colorFlash
            text="Share a little about your team and what you're trying to build. We'll get back to you to find the right place to start."
            className="max-w-[70%] text-pretty font-sans text-lg font-light leading-relaxed text-foreground-primary/70"
          />
        </div>
        <div className="relative lg:w-1/2 rise-in" style={{ animationDelay: "0.3s" }}>
          <div className="rounded-2xl bg-white p-7 lg:p-10">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}

import type { Metadata } from "next";
import { ContactForm } from "@/tribe/components/ContactForm";
import { FadeChars } from "@/tribe/components/FadeChars";

export const metadata: Metadata = {
  title: "Contact — Tribe AI",
  description: "Start a conversation with Tribe AI.",
};

export default function ContactPage() {
  return (
    <main className="container mx-auto grid min-h-screen w-full gap-12 px-5 pt-40 pb-28 lg:grid-cols-2 lg:px-10">
      <div className="flex flex-col justify-center gap-6">
        <p className="font-caption text-xs uppercase tracking-wider">Start a conversation</p>
        <FadeChars
          as="h1"
          introOnMount
          text="Tell us where you're headed."
          className="max-w-md font-serif text-4xl font-light leading-[1.15] lg:text-6xl"
        />
        <p className="max-w-md text-lg font-light leading-relaxed text-foreground-primary/70">
          Share a little about your team and what you&apos;re trying to build. We&apos;ll get back to you to find the right place to start.
        </p>
      </div>
      <ContactForm />
    </main>
  );
}

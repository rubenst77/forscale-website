import type { Metadata } from "next";
import Link from "next/link";
import careers from "@/tribe/content/careers.json";
import { TribeButton } from "@/tribe/components/TribeButton";

export const metadata: Metadata = {
  title: "Careers — Tribe AI",
  description:
    "Tribe is building a category-defining AI company. Our core team makes our ambition a reality. Come build with us.",
};

export default function CareersPage() {
  return (
    <main className="w-full">
      <section className="relative flex min-h-screen items-end overflow-hidden bg-foreground-primary px-5 pb-20 text-background-primary lg:items-center lg:px-10">
        <iframe
          title="Tribe careers film"
          src="https://fast.wistia.net/embed/iframe/4gjf0bp6si?autoPlay=true&muted=true&endVideoBehavior=loop&controlsVisibleOnLoad=false&playbar=false"
          className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover opacity-70"
          allow="autoplay; fullscreen"
        />
        <div className="absolute inset-0 bg-foreground-primary/45" />
        <div className="container relative z-10 mx-auto flex flex-col items-center gap-6 text-center">
          <p className="font-caption text-xs uppercase tracking-wider">Careers at Tribe</p>
          <h1 className="font-serif text-5xl font-light lg:text-7xl">It takes a Tribe.</h1>
          <p className="max-w-xl text-lg font-light text-background-primary/75">
            The hardest problem in AI isn&apos;t the models. It&apos;s making them work inside the world&apos;s most complex companies. That&apos;s what we build. Come build with us.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <TribeButton href="#open-roles" variant="light">
              View open roles
            </TribeButton>
          </div>
        </div>
      </section>
      <section id="open-roles" className="container mx-auto px-5 py-24 lg:px-10">
        <h2 className="mb-10 font-serif text-4xl font-light">Open roles</h2>
        <ul className="divide-y divide-foreground-primary/10">
          {careers.map((job) => (
            <li key={job.slug}>
              <Link href={job.href} className="flex items-center justify-between gap-6 py-6 hover:opacity-60">
                <span className="font-serif text-2xl font-light">{job.title}</span>
                <span className="font-caption text-xs uppercase tracking-wider text-foreground-primary/50">
                  {job.description}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

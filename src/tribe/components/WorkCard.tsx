import Link from "next/link";
import type { WorkProject } from "@/tribe/content/work";

/** Project card in the style of the page. The wide one opens the list. */
export function WorkCard({ project, wide = false }: { project: WorkProject; wide?: boolean }) {
  return (
    <Link href={project.href} className={`work-card relative isolate block${wide ? " work-card-wide" : ""}`}>
      <article className="group rounded-lg p-2 text-background-primary">
        <div className="work-card-visual relative overflow-hidden rounded bg-background-primary">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/work/${project.slug}-card.webp`} alt="" loading={wide ? "eager" : "lazy"} decoding="async" className="work-card-art" />
        </div>
        <div className="work-card-text">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.logo.src}
            alt={project.client}
            width={project.logo.width}
            height={project.logo.height}
            className="work-card-logo"
          />
          <h2 className="text-balance font-serif font-light">{project.title}</h2>
          <p className="font-sans text-background-primary/70">{project.card}</p>
        </div>
      </article>
    </Link>
  );
}

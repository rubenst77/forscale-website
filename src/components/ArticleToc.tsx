"use client";

import { useEffect, useState } from "react";

/** Sticky list of sections. Marks the one being read. */
export function ArticleToc({ sections, label }: { sections: { id: string; title: string }[]; label: string }) {
  const [active, setActive] = useState(sections[0]?.id ?? "");

  useEffect(() => {
    const targets = sections
      .map((section) => document.getElementById(section.id))
      .filter((element): element is HTMLElement => element !== null);
    const observer = new IntersectionObserver(
      () => {
        const line = window.innerHeight * 0.32;
        let current = targets[0]?.id ?? "";
        for (const target of targets) {
          if (target.getBoundingClientRect().top <= line) current = target.id;
        }
        setActive(current);
      },
      { rootMargin: "0px 0px -68% 0px" },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [sections]);

  return (
    <nav aria-label={label} className="news-toc">
      <ol>
        {sections.map((section) => (
          <li key={section.id}>
            <a href={`#${section.id}`} aria-current={active === section.id ? "true" : undefined}>
              {section.title.replace(/^\d+\.\s+/, "")}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

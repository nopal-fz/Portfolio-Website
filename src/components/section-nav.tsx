"use client";

import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
];

/** Section links whose indicator follows the section currently in view. */
export function SectionNav() {
  const [active, setActive] = useState("about");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      // a section counts as active while it crosses the upper third of the viewport
      { rootMargin: "-30% 0px -65% 0px" },
    );
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="Sections" className="hidden lg:block">
      <ul className="mt-16 flex w-max flex-col gap-4">
        {SECTIONS.map(({ id, label }) => {
          const on = active === id;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={() => setActive(id)}
                aria-current={on ? "true" : undefined}
                className="group flex items-center py-1"
              >
                <span
                  aria-hidden="true"
                  className={`mr-4 h-px transition-all duration-300 motion-reduce:transition-none ${
                    on ? "w-16 bg-foreground" : "w-8 bg-muted group-hover:w-16 group-hover:bg-foreground"
                  }`}
                />
                <span
                  className={`text-xs font-semibold uppercase tracking-widest transition-colors ${
                    on ? "text-foreground" : "text-muted group-hover:text-foreground"
                  }`}
                >
                  {label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

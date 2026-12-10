"use client";

import { useEffect, useState } from "react";

export const SECTIONS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
];

/** Numbered section links; the active one follows scrolling. */
export function SectionNav() {
  const [active, setActive] = useState("about");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="Sections" className="hidden lg:block">
      <ul className="mt-14 flex flex-col gap-3">
        {SECTIONS.map(({ id, label }, i) => {
          const on = active === id;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={() => setActive(id)}
                aria-current={on ? "true" : undefined}
                className="group flex items-baseline gap-4 py-1"
              >
                <span
                  className={`font-mono text-xs transition-colors ${on ? "text-accent" : "text-muted group-hover:text-accent"}`}
                >
                  0{i + 1}
                </span>
                <span
                  className={`text-sm font-medium transition-all duration-300 motion-reduce:transition-none ${
                    on ? "translate-x-1.5 text-foreground" : "text-muted group-hover:translate-x-1.5 group-hover:text-foreground"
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

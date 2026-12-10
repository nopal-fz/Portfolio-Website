import type { ExperienceEntry } from "@/data/experience";
import type { Project } from "@/data/projects";
import { ArrowUpRight } from "@/components/icons";

function Stack({ tags }: { tags: string[] }) {
  if (!tags.length) return null;
  return (
    <p className="mt-3 font-mono text-xs text-muted">
      <span className="sr-only">Technologies: </span>
      {tags.join(" / ")}
    </p>
  );
}

/** One stop on the experience timeline: a dot on the rail, date, role, details. */
export function TimelineItem({ e }: { e: ExperienceEntry }) {
  return (
    <li className="group relative pl-8">
      <span
        aria-hidden="true"
        className="absolute left-0 top-2 size-[9px] -translate-x-1/2 rounded-full border border-muted bg-background transition-colors duration-300 group-hover:border-accent group-hover:bg-accent motion-reduce:transition-none"
      />
      <p className="font-mono text-xs text-muted">{e.period}</p>
      <h3 className="mt-1.5 font-medium leading-snug text-foreground transition-colors group-hover:text-accent">
        {e.role} <span className="text-body">· {e.org}</span>
      </h3>
      <p className="mt-2 text-sm leading-normal">{e.description}</p>
      <Stack tags={e.tags} />
    </li>
  );
}

export function ProjectCard({ p, index }: { p: Project; index: number }) {
  return (
    <li className="group relative rounded-xl border border-line bg-surface/40 p-5 transition duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-surface motion-reduce:transition-none sm:p-6">
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-xs text-muted transition-colors group-hover:text-accent">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="font-heading text-lg font-semibold leading-snug text-foreground">
            <a href={p.repo} target="_blank" rel="noreferrer noopener" className="after:absolute after:inset-0 after:rounded-xl">
              {p.title}
              <ArrowUpRight className="ml-1.5 inline-block size-4 translate-y-px text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent motion-reduce:transition-none" />
              <span className="sr-only"> (GitHub repository)</span>
            </a>
          </h3>
          <p className="mt-2 text-sm leading-normal">{p.description}</p>
          <div className="flex flex-wrap items-center justify-between gap-x-4">
            <Stack tags={p.tags} />
            {p.demo && (
              <a
                href={p.demo}
                target="_blank"
                rel="noreferrer noopener"
                className="relative z-10 mt-3 inline-flex items-center gap-1 font-mono text-xs font-medium text-accent hover:underline"
              >
                live demo
                <ArrowUpRight className="size-3" />
              </a>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}

export function ProjectRow({ p }: { p: Project }) {
  return (
    <li className="border-t border-line last:border-b">
      <a href={p.repo} target="_blank" rel="noreferrer noopener" className="group flex items-start justify-between gap-6 py-4">
        <span className="min-w-0">
          <span className="block font-medium text-foreground transition-colors group-hover:text-accent">{p.title}</span>
          <span className="mt-1 block text-sm">{p.description}</span>
        </span>
        <ArrowUpRight className="mt-1 size-4 shrink-0 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent motion-reduce:transition-none" />
      </a>
    </li>
  );
}

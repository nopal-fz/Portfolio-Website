import type { ExperienceEntry } from "@/data/experience";
import type { Project } from "@/data/projects";
import { ArrowUpRight } from "@/components/icons";

/** Hover backdrop shared by experience and project cards (large screens only). */
function Backdrop() {
  return (
    <div
      aria-hidden="true"
      className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-lg transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-accent/[0.045]"
    />
  );
}

function Tags({ tags }: { tags: string[] }) {
  if (!tags.length) return null;
  return (
    <ul className="mt-3 flex flex-wrap gap-2" aria-label="Technologies used">
      {tags.map((t) => (
        <li key={t} className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium leading-5 text-accent">
          {t}
        </li>
      ))}
    </ul>
  );
}

const hoverDim = "group relative transition-all motion-reduce:transition-none lg:hover:!opacity-100 lg:group-hover/list:opacity-50";

export function ExperienceCard({ e }: { e: ExperienceEntry }) {
  const heading = (
    <>
      {e.role} · {e.org}
      {e.url && (
        <ArrowUpRight className="ml-1 inline-block size-3.5 shrink-0 translate-y-px transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" />
      )}
    </>
  );
  return (
    <li>
      <div className={`${hoverDim} grid gap-2 sm:grid-cols-8 sm:gap-6`}>
        <Backdrop />
        <p className="z-10 mt-1 text-xs font-semibold uppercase tracking-wide text-muted sm:col-span-2">
          {e.period}
        </p>
        <div className="z-10 sm:col-span-6">
          <h3 className="font-medium leading-snug text-foreground transition-colors group-hover:text-accent">
            {e.url ? (
              <a href={e.url} target="_blank" rel="noreferrer noopener">
                <span aria-hidden="true" className="absolute -inset-x-4 -inset-y-2.5 hidden rounded lg:-inset-x-6 lg:-inset-y-4 lg:block" />
                {heading}
              </a>
            ) : (
              heading
            )}
          </h3>
          <p className="mt-2 text-sm leading-normal">{e.description}</p>
          <Tags tags={e.tags} />
        </div>
      </div>
    </li>
  );
}

export function ProjectCard({ p }: { p: Project }) {
  return (
    <li>
      <div className={hoverDim}>
        <Backdrop />
        <div className="z-10">
          <h3 className="font-medium leading-snug text-foreground transition-colors group-hover:text-accent">
            <a href={p.repo} target="_blank" rel="noreferrer noopener" aria-label={`${p.title} (GitHub repository)`}>
              <span aria-hidden="true" className="absolute -inset-x-4 -inset-y-2.5 hidden rounded lg:-inset-x-6 lg:-inset-y-4 lg:block" />
              {p.title}
              <ArrowUpRight className="ml-1 inline-block size-3.5 translate-y-px transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" />
            </a>
          </h3>
          <p className="mt-2 text-sm leading-normal">{p.description}</p>
          {p.demo && (
            <a
              href={p.demo}
              target="_blank"
              rel="noreferrer noopener"
              className="relative z-20 mt-2 inline-flex items-center gap-1 text-sm font-medium text-foreground hover:text-accent"
            >
              Live demo
              <ArrowUpRight className="size-3.5" />
            </a>
          )}
          <Tags tags={p.tags} />
        </div>
      </div>
    </li>
  );
}

export function ProjectRow({ p }: { p: Project }) {
  return (
    <li className="border-t border-line last:border-b">
      <a
        href={p.repo}
        target="_blank"
        rel="noreferrer noopener"
        className="group flex flex-col gap-1 py-3.5 transition-[padding] duration-200 hover:pl-2 motion-reduce:transition-none"
      >
        <span className="font-medium text-foreground transition-colors group-hover:text-accent">{p.title}</span>
        <span className="text-sm">{p.description}</span>
      </a>
    </li>
  );
}

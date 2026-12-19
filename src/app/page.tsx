import Link from "next/link";
import { PROFILE } from "@/data/profile";
import { experience } from "@/data/experience";
import { featuredProjects, otherProjects } from "@/data/projects";
import { Background } from "@/components/background";
import { LocalTime } from "@/components/local-time";
import { Reveal } from "@/components/reveal";
import { SectionNav } from "@/components/section-nav";
import { ProjectCard, ProjectRow, TimelineItem } from "@/components/entries";
import { ArrowUpRight, GitHubIcon, LinkedInIcon, MailIcon, ResumeIcon } from "@/components/icons";

const socials = [
  { label: "GitHub", href: PROFILE.links.github, Icon: GitHubIcon },
  { label: "LinkedIn", href: PROFILE.links.linkedin, Icon: LinkedInIcon },
  { label: "Email", href: `mailto:${PROFILE.email}`, Icon: MailIcon },
  { label: "Résumé (PDF)", href: PROFILE.links.resume, Icon: ResumeIcon },
];

function SectionHeading({ index, children }: { index: number; children: React.ReactNode }) {
  // sticky on phones so the reader knows where they are; a quiet label on large screens
  return (
    <div className="sticky top-0 z-20 -mx-6 mb-6 bg-background/80 px-6 py-4 backdrop-blur md:-mx-12 md:px-12 lg:static lg:mx-0 lg:mb-8 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
      <h2 className="flex items-center gap-3 font-mono text-xs text-muted">
        <span className="text-accent">0{index}</span>
        <span className="uppercase tracking-widest">{children}</span>
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
      </h2>
    </div>
  );
}

function TextLink({ href, children, external }: { href: string; children: React.ReactNode; external?: boolean }) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer noopener" : undefined}
      className="group inline-flex items-center gap-1 font-medium text-foreground transition-colors hover:text-accent"
    >
      {children}
      <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" />
    </a>
  );
}

export default function HomePage() {
  return (
    <>
      <a
        href="#content"
        className="absolute left-0 top-0 z-50 -translate-y-full bg-accent px-4 py-3 text-sm font-semibold text-background focus-visible:translate-y-0"
      >
        Skip to content
      </a>
      <Background />
      <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 md:px-12 md:py-16 lg:py-0">
        <div className="lg:flex lg:justify-between lg:gap-12">
          <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[44%] lg:flex-col lg:justify-between lg:py-24">
            <div>
              <div className="enter" style={{ animationDelay: "0ms" }}>
                <LocalTime place={PROFILE.location} timeZone={PROFILE.timezone} />
              </div>
              <h1 style={{ animationDelay: "80ms" }} className="enter mt-6 font-heading text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                <Link href="/">
                  {PROFILE.name}
                </Link>
              </h1>
              <p style={{ animationDelay: "180ms" }} className="enter mt-3 text-lg font-medium text-foreground sm:text-xl">
                {PROFILE.title}
              </p>
              <p style={{ animationDelay: "280ms" }} className="enter mt-4 max-w-xs leading-normal">
                {PROFILE.tagline}
              </p>
              <div className="enter" style={{ animationDelay: "380ms" }}>
                <SectionNav />
              </div>
            </div>
            <ul style={{ animationDelay: "480ms" }} className="enter mt-8 flex items-center gap-5" aria-label="Elsewhere">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noreferrer noopener" : undefined}
                    aria-label={label}
                    title={label}
                    className="block text-muted transition hover:-translate-y-0.5 hover:text-accent motion-reduce:transition-none"
                  >
                    <Icon className="size-[22px]" />
                  </a>
                </li>
              ))}
            </ul>
          </header>

          <main id="content" className="pt-20 lg:w-[56%] lg:py-24">
            <section id="about" aria-label="About me" className="mb-20 scroll-mt-16 lg:mb-32 lg:scroll-mt-24">
              <div className="enter" style={{ animationDelay: "200ms" }}>
                <SectionHeading index={1}>About</SectionHeading>
              </div>
              <div className="space-y-4">
                {PROFILE.about.map((p, i) => (
                  <p key={p.slice(0, 24)} className="enter" style={{ animationDelay: `${300 + i * 120}ms` }}>
                    {p}
                  </p>
                ))}
              </div>
            </section>

            <section id="experience" aria-label="Experience" className="mb-20 scroll-mt-16 lg:mb-32 lg:scroll-mt-24">
              <SectionHeading index={2}>Experience</SectionHeading>
              <Reveal>
                <ol className="ml-1 space-y-10 border-l border-line">
                  {experience.map((e) => (
                    <TimelineItem key={e.role + e.org} e={e} />
                  ))}
                </ol>
                <div className="mt-10">
                  <TextLink href={PROFILE.links.resume}>View full résumé</TextLink>
                </div>
              </Reveal>
            </section>

            <section id="projects" aria-label="Projects" className="mb-20 scroll-mt-16 lg:mb-32 lg:scroll-mt-24">
              <SectionHeading index={3}>Projects</SectionHeading>
              <Reveal>
                <ul className="space-y-4">
                  {featuredProjects.map((p, i) => (
                    <ProjectCard key={p.title} p={p} index={i} />
                  ))}
                </ul>
              </Reveal>
              <Reveal className="mt-14">
                <h3 className="mb-2 font-mono text-xs uppercase tracking-widest text-muted">More projects</h3>
                <ul>
                  {otherProjects.map((p) => (
                    <ProjectRow key={p.title} p={p} />
                  ))}
                </ul>
                <div className="mt-6">
                  <TextLink href={PROFILE.links.githubRepos} external>
                    View all projects on GitHub
                  </TextLink>
                </div>
              </Reveal>
            </section>

            <footer className="pb-16 font-mono text-xs text-muted sm:pb-0">
              © 2026 {PROFILE.name} · built with Next.js, deployed on Vercel
              <span className="mt-2 block">
                Learning notes:{" "}
                <a href="https://ai-engineer-handbook-eight.vercel.app" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 transition-colors hover:text-accent">
                  AI Engineer Handbook
                </a>
              </span>
            </footer>
          </main>
        </div>
      </div>
    </>
  );
}

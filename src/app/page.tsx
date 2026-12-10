import Link from "next/link";
import { PROFILE } from "@/data/profile";
import { experience } from "@/data/experience";
import { featuredProjects, otherProjects } from "@/data/projects";
import { SectionNav } from "@/components/section-nav";
import { Spotlight } from "@/components/spotlight";
import { ExperienceCard, ProjectCard, ProjectRow } from "@/components/entries";
import { ArrowUpRight, GitHubIcon, LinkedInIcon, MailIcon, ResumeIcon } from "@/components/icons";

const socials = [
  { label: "GitHub", href: PROFILE.links.github, Icon: GitHubIcon },
  { label: "LinkedIn", href: PROFILE.links.linkedin, Icon: LinkedInIcon },
  { label: "Email", href: `mailto:${PROFILE.email}`, Icon: MailIcon },
  { label: "Résumé (PDF)", href: PROFILE.links.resume, Icon: ResumeIcon },
];

function SectionHeading({ children }: { children: React.ReactNode }) {
  // sticky label on phones; visually hidden on large screens, where the sidebar nav names the section
  return (
    <div className="sticky top-0 z-20 -mx-6 mb-4 bg-background/80 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only">
      <h2 className="text-sm font-semibold uppercase tracking-widest text-foreground">{children}</h2>
    </div>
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
      <Spotlight />
      <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 md:px-12 md:py-16 lg:py-0">
        <div className="lg:flex lg:justify-between lg:gap-4">
          <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[46%] lg:flex-col lg:justify-between lg:py-24">
            <div>
              <h1 className="font-heading text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                <Link href="/">{PROFILE.name}</Link>
              </h1>
              <p className="mt-3 text-lg font-medium tracking-tight text-foreground sm:text-xl">{PROFILE.title}</p>
              <p className="mt-4 max-w-xs leading-normal">{PROFILE.tagline}</p>
              <SectionNav />
            </div>
            <ul className="mt-8 flex items-center gap-5" aria-label="Elsewhere">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noreferrer noopener" : undefined}
                    aria-label={label}
                    title={label}
                    className="block text-muted transition hover:-translate-y-0.5 hover:text-foreground motion-reduce:transition-none"
                  >
                    <Icon className="size-6" />
                  </a>
                </li>
              ))}
            </ul>
          </header>

          <main id="content" className="pt-24 lg:w-[54%] lg:py-24">
            <section id="about" aria-label="About me" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
              <SectionHeading>About</SectionHeading>
              <div className="space-y-4">
                {PROFILE.about.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </section>

            <section id="experience" aria-label="Experience and education" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
              <SectionHeading>Experience</SectionHeading>
              <ol className="group/list space-y-12">
                {experience.map((e) => (
                  <ExperienceCard key={e.role + e.org} e={e} />
                ))}
              </ol>
              <a
                href={PROFILE.links.resume}
                className="group mt-12 inline-flex items-center gap-1 font-semibold text-foreground hover:text-accent"
              >
                View full résumé
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" />
              </a>
            </section>

            <section id="projects" aria-label="Selected projects" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
              <SectionHeading>Projects</SectionHeading>
              <ul className="group/list space-y-12">
                {featuredProjects.map((p) => (
                  <ProjectCard key={p.title} p={p} />
                ))}
              </ul>
              <h3 className="mt-16 mb-2 text-sm font-semibold uppercase tracking-widest text-foreground">More projects</h3>
              <ul>
                {otherProjects.map((p) => (
                  <ProjectRow key={p.title} p={p} />
                ))}
              </ul>
              <a
                href={PROFILE.links.githubRepos}
                target="_blank"
                rel="noreferrer noopener"
                className="group mt-6 inline-flex items-center gap-1 font-semibold text-foreground hover:text-accent"
              >
                View all projects on GitHub
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" />
              </a>
            </section>

            <footer className="max-w-md pb-16 text-sm text-muted sm:pb-0">
              Built with Next.js and Tailwind CSS, deployed on Vercel. Type set in Space Grotesk and Inter.
            </footer>
          </main>
        </div>
      </div>
    </>
  );
}

import { prisma } from "@/lib/prisma";
import { toProject } from "@/lib/project";
import { Hero } from "@/components/public/hero";
import { ProjectGrid } from "@/components/public/project-grid";
import { ContactForm } from "@/components/public/contact-form";
import { StackSection } from "@/components/public/stack-section";
import { PROFILE } from "@/data/profile";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const rows = await prisma.project.findMany({
    orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
  });
  const projects = rows.map(toProject);

  return (
    <>
      <Hero />
      <main className="flex-1">
        <section id="projects" className="mx-auto w-full max-w-5xl px-6 py-16">
          <h2 className="text-3xl font-bold tracking-tight">Projects</h2>
          <p className="mt-2 text-muted-foreground">
            Selected work in RAG/LLM, MLOps, data engineering, and AI agents.
          </p>
          <div className="mt-8">
            <ProjectGrid projects={projects} />
          </div>
        </section>

        <section id="stack" className="mx-auto w-full max-w-5xl px-6 py-16">
          <StackSection />
        </section>

        <section id="contact" className="mx-auto w-full max-w-5xl px-6 py-16">
          <h2 className="text-3xl font-bold tracking-tight">Contact</h2>
          <p className="mt-2 text-muted-foreground">
            Looking for AI/ML engineering? Let&apos;s talk.
          </p>
          <div className="mb-12 mt-10 text-center">
            <p className="mb-2 font-mono text-xs tracking-[0.05em] text-muted-foreground">
              DIRECT CONTACT
            </p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="text-2xl font-bold tracking-[-0.01em] text-foreground transition-colors duration-150 hover:text-primary md:text-4xl"
            >
              {PROFILE.email}
            </a>
          </div>
          <div className="mx-auto max-w-3xl">
            <ContactForm />
          </div>
          <p className="mt-8 text-center font-mono text-[13px] text-muted-foreground">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 transition-colors duration-150 hover:text-primary"
            >
              View source code on GitHub
            </a>
          </p>
        </section>
      </main>

      <footer className="border-t py-8 text-center text-sm text-muted-foreground">
        <div className="mx-auto mb-4 flex max-w-5xl items-center justify-center gap-6 px-6 font-mono text-[13px]">
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-150 hover:text-primary"
          >
            GitHub
          </a>
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-150 hover:text-primary"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.links.kaggle}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-150 hover:text-primary"
          >
            Kaggle
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="transition-colors duration-150 hover:text-primary"
          >
            Email
          </a>
        </div>
        <p className="text-sm">© {new Date().getFullYear()} {PROFILE.name}</p>
      </footer>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, FolderGit, ExternalLink } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { toProject } from "@/lib/project";
import { Markdown } from "@/components/public/markdown";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CATEGORY_LABELS } from "@/types/project";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = await prisma.project.findUnique({ where: { slug } });
  return {
    title: p ? `${p.title} — Naufal Faiz` : "Project",
    description: p?.summary,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const row = await prisma.project.findUnique({ where: { slug } });
  if (!row) notFound();
  const p = toProject(row);

  return (
    <article className="mx-auto w-full max-w-3xl px-6 py-12">
      <Button asChild variant="ghost" size="sm" className="mb-6 -ml-2">
        <Link href="/#projects">
          <ArrowLeft className="size-4" /> Back to projects
        </Link>
      </Button>

      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="secondary">{CATEGORY_LABELS[p.category]}</Badge>
        {p.featured && <Badge variant="outline">★ Featured</Badge>}
      </div>
      <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
        {p.title}
      </h1>
      <p className="mt-3 text-lg text-muted-foreground">{p.summary}</p>

      <div className="mt-6 flex flex-wrap gap-1.5">
        {p.techStack.map((t) => (
          <Badge key={t} variant="outline" className="font-mono">
            {t}
          </Badge>
        ))}
      </div>

      <div className="mt-6 flex gap-3">
        {p.githubUrl && (
          <Button asChild size="sm" variant="outline">
            <a href={p.githubUrl} target="_blank" rel="noopener noreferrer">
              <FolderGit className="size-4" /> Source Code
            </a>
          </Button>
        )}
        {p.demoUrl && (
          <Button asChild size="sm">
            <a href={p.demoUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="size-4" /> Live Demo
            </a>
          </Button>
        )}
      </div>

      <div className="mt-10 border-t pt-8">
        <Markdown>{p.content}</Markdown>
      </div>
    </article>
  );
}

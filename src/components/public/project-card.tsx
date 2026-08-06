import Link from "next/link";
import { FolderGit, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CATEGORY_LABELS, type Project } from "@/types/project";

export function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (p: Project) => void;
}) {
  return (
    <Card
      className="group flex cursor-pointer flex-col rounded-lg border-border transition-colors duration-150 hover:border-[#505050] hover:bg-[#2d2d2d]"
      onClick={() => onOpen(project)}
    >
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between gap-2">
          <Badge className="bg-[#1a4d99] px-2 text-xs text-[#b3d9ff]">
            {CATEGORY_LABELS[project.category]}
          </Badge>
          {project.featured && <Badge variant="outline">Featured</Badge>}
        </div>
        <CardTitle className="mt-3 text-lg group-hover:underline">
          {project.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-4">
        <p className="flex-1 text-sm text-muted-foreground line-clamp-3">
          {project.summary}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 4).map((t) => (
            <Badge key={t} variant="outline" className="font-mono text-[11px]">
              {t}
            </Badge>
          ))}
          {project.techStack.length > 4 && (
            <span className="text-xs text-muted-foreground self-center">
              +{project.techStack.length - 4}
            </span>
          )}
        </div>
        <div
          className="flex items-center gap-3 text-xs text-muted-foreground"
          onClick={(e) => e.stopPropagation()}
        >
          {project.githubUrl && (
            <Link
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-foreground"
            >
              <FolderGit className="size-3.5" /> Source
            </Link>
          )}
          {project.demoUrl && (
            <Link
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-foreground"
            >
              <ExternalLink className="size-3.5" /> Live Demo
            </Link>
          )}
          <Link
            href={`/projects/${project.slug}`}
            className="ml-auto inline-flex items-center gap-1 hover:text-[#3080ff]"
          >
            Details →
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}

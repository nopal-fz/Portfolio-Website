"use client";

import { FolderGit, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Markdown } from "@/components/public/markdown";
import { CATEGORY_LABELS, type Project } from "@/types/project";

export function ProjectDetailDialog({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  return (
    <Dialog open={project !== null} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
        {project && (
          <>
            <DialogHeader>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary">
                  {CATEGORY_LABELS[project.category]}
                </Badge>
                {project.featured && <Badge variant="outline">★ Featured</Badge>}
              </div>
              <DialogTitle className="text-2xl">{project.title}</DialogTitle>
              <DialogDescription>{project.summary}</DialogDescription>
            </DialogHeader>

            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((t) => (
                <Badge key={t} variant="outline" className="font-mono">
                  {t}
                </Badge>
              ))}
            </div>

            <div className="flex gap-3">
              {project.githubUrl && (
                <Button asChild size="sm" variant="outline">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FolderGit className="size-4" /> Source Code
                  </a>
                </Button>
              )}
              {project.demoUrl && (
                <Button asChild size="sm">
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="size-4" /> Live Demo
                  </a>
                </Button>
              )}
            </div>

            <Markdown>{project.content}</Markdown>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

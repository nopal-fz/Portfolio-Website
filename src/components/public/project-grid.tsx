"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/public/project-card";
import { ProjectDetailDialog } from "@/components/public/project-detail-dialog";
import { CATEGORY_LABELS, type Category, type Project } from "@/types/project";

const FILTERS: ("ALL" | Category)[] = [
  "ALL",
  "RAG_LLM",
  "MLOPS",
  "DATA_SCIENCE",
  "AGENTS_BOTS",
];

function filterLabel(f: "ALL" | Category) {
  return f === "ALL" ? "All" : CATEGORY_LABELS[f];
}

export function ProjectGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<"ALL" | Category>("ALL");
  const [active, setActive] = useState<Project | null>(null);

  const visible =
    filter === "ALL"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <>
      <div className="relative z-10 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <Button
            key={f}
            size="sm"
            type="button"
            variant={filter === f ? "default" : "outline"}
            onClick={() => setFilter(f)}
          >
            {filterLabel(f)}
          </Button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="text-muted-foreground">No projects in this category yet.</p>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <ProjectCard key={p.id} project={p} onOpen={setActive} />
          ))}
        </div>
      )}

      <ProjectDetailDialog project={active} onClose={() => setActive(null)} />
    </>
  );
}

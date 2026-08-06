import Link from "next/link";
import { Plus } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { toProject } from "@/lib/project";
import { ProjectsTable } from "@/components/admin/projects-table";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export default async function AdminProjectsPage() {
  const rows = await prisma.project.findMany({
    orderBy: { createdAt: "desc" },
  });
  const projects = rows.map(toProject);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Projects</h1>
        <Button asChild>
          <Link href="/admin/projects/new">
            <Plus className="size-4" /> New Project
          </Link>
        </Button>
      </div>
      <ProjectsTable projects={projects} />
    </div>
  );
}

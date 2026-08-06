import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { toProject } from "@/lib/project";
import { ProjectForm } from "@/components/admin/project-form";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export const metadata = { title: "Edit Project | Admin" };

export default async function EditProjectPage({ params }: Props) {
  const { id } = await params;
  const row = await prisma.project.findUnique({ where: { id } });
  if (!row) notFound();
  const project = toProject(row);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Edit Project</h1>
      <ProjectForm project={project} />
    </div>
  );
}

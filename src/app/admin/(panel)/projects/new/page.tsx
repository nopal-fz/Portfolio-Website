import { ProjectForm } from "@/components/admin/project-form";

export const metadata = { title: "New Project — Admin" };

export default function NewProjectPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">New Project</h1>
      <ProjectForm />
    </div>
  );
}

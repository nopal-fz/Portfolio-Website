import Link from "next/link";
import { Plus, FolderGit, Star, Layers } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { CATEGORY_LABELS } from "@/types/project";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const projects = await prisma.project.findMany();
  const byCategory = Object.fromEntries(
    Object.keys(CATEGORY_LABELS).map((c) => [
      c,
      projects.filter((p) => p.category === c).length,
    ])
  );

  const stats = [
    { label: "Total Projects", value: projects.length, icon: FolderGit },
    { label: "Featured", value: projects.filter((p) => p.featured).length, icon: Star },
    { label: "Categories", value: Object.keys(CATEGORY_LABELS).length, icon: Layers },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <Button asChild>
          <Link href="/admin/projects/new">
            <Plus className="size-4" /> New Project
          </Link>
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <Card key={s.label}>
            <CardHeader className="flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {s.label}
              </CardTitle>
              <s.icon className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{s.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium">
            Projects per category
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {Object.entries(byCategory).map(([cat, count]) => (
              <span
                key={cat}
                className="rounded-md border px-3 py-1.5 text-sm"
              >
                {CATEGORY_LABELS[cat as keyof typeof CATEGORY_LABELS]}:{" "}
                <strong>{count}</strong>
              </span>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

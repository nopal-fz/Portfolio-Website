"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { isAuthed } from "@/lib/session";
import type { Category } from "@/types/project";

const projectSchema = z.object({
  title: z.string().min(1, "Title is required"),
  slug: z
    .string()
    .min(1)
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Lowercase letters, numbers, hyphens only"),
  category: z.enum(["RAG_LLM", "MLOPS", "DATA_SCIENCE", "AGENTS_BOTS"]),
  summary: z.string().min(1, "Summary is required"),
  content: z.string().min(1, "Content is required"),
  techStack: z.string().min(1, "Comma-separated tech stack required"),
  githubUrl: z.string().url().or(z.literal("")).optional(),
  demoUrl: z.string().url().or(z.literal("")).optional(),
  imageUrl: z.string().url().or(z.literal("")).optional(),
  featured: z
    .string()
    .optional()
    .transform((v) => v === "true"),
});

type Parsed = {
  title: string;
  slug: string;
  category: Category;
  summary: string;
  content: string;
  techStack: string[];
  githubUrl: string | null;
  demoUrl: string | null;
  imageUrl: string | null;
  featured: boolean;
};

function parseProject(data: FormData): Parsed {
  const raw = projectSchema.parse(Object.fromEntries(data));
  return {
    title: raw.title.trim(),
    slug: raw.slug.trim(),
    category: raw.category,
    summary: raw.summary.trim(),
    content: raw.content,
    techStack: raw.techStack
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
    githubUrl: raw.githubUrl || null,
    demoUrl: raw.demoUrl || null,
    imageUrl: raw.imageUrl || null,
    featured: raw.featured,
  };
}

async function guard() {
  if (!(await isAuthed())) redirect("/admin/login");
}

export async function createProject(data: FormData) {
  await guard();
  const values = parseProject(data);
  await prisma.project.create({ data: values });
  redirect("/admin/projects");
}

export async function updateProject(id: string, data: FormData) {
  await guard();
  const values = parseProject(data);
  await prisma.project.update({ where: { id }, data: values });
  redirect("/admin/projects");
}

export async function deleteProject(id: string) {
  await guard();
  await prisma.project.delete({ where: { id } });
  redirect("/admin/projects");
}

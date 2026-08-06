"use client";

import { useTransition } from "react";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Loader2, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Markdown } from "@/components/public/markdown";
import { createProject, updateProject } from "@/app/admin/(panel)/actions";
import { CATEGORY_LABELS, type Project } from "@/types/project";

const schema = z.object({
  title: z.string().min(1, "Title is required"),
  slug: z
    .string()
    .min(1)
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Lowercase letters, numbers, hyphens only"),
  category: z.enum(["RAG_LLM", "MLOPS", "DATA_SCIENCE", "AGENTS_BOTS"]),
  summary: z.string().min(1, "Summary is required"),
  content: z.string().min(1, "Content is required"),
  techStack: z.string().min(1, "Comma-separated tech stack required"),
  githubUrl: z.string().url("Invalid URL").or(z.literal("")).optional(),
  demoUrl: z.string().url("Invalid URL").or(z.literal("")).optional(),
  imageUrl: z.string().url("Invalid URL").or(z.literal("")).optional(),
  featured: z.boolean().optional(),
});

type FormValues = z.infer<typeof schema>;

function toFormValues(p: Project): FormValues {
  return {
    title: p.title,
    slug: p.slug,
    category: p.category,
    summary: p.summary,
    content: p.content,
    techStack: p.techStack.join(", "),
    githubUrl: p.githubUrl ?? "",
    demoUrl: p.demoUrl ?? "",
    imageUrl: p.imageUrl ?? "",
    featured: p.featured,
  };
}

export function ProjectForm({ project }: { project?: Project }) {
  const [pending, startTransition] = useTransition();
  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: project ? toFormValues(project) : {
      category: "RAG_LLM",
      featured: false,
      techStack: "",
    },
  });

  const content = watch("content") ?? "";

  function onSubmit(values: FormValues) {
    const fd = new FormData();
    for (const [k, v] of Object.entries(values)) {
      fd.append(k, v === undefined ? "" : String(v));
    }
    startTransition(async () => {
      try {
        if (project) {
          await updateProject(project.id, fd);
        } else {
          await createProject(fd);
        }
        toast.success(project ? "Project updated" : "Project created");
      } catch (e) {
        // redirect in action throws; must not swallow it or navigation breaks
        if (e instanceof Error && e.message.includes("NEXT_REDIRECT")) throw e;
        if (e instanceof Error && e.message.includes("slug")) {
          toast.error("Slug already exists — pick another");
        } else {
          toast.error("Failed to save project");
        }
      }
    });
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6"
      noValidate
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="title">Title</Label>
          <Input id="title" placeholder="Project title" {...register("title")} />
          {errors.title && (
            <p className="text-xs text-destructive">{errors.title.message}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="slug">Slug</Label>
          <Input
            id="slug"
            placeholder="my-project-slug"
            {...register("slug")}
          />
          {errors.slug && (
            <p className="text-xs text-destructive">{errors.slug.message}</p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label>Category</Label>
          <Controller
            control={control}
            name="category"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(CATEGORY_LABELS).map(([value, label]) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.category && (
            <p className="text-xs text-destructive">{errors.category.message}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="techStack">Tech Stack (comma separated)</Label>
          <Input
            id="techStack"
            placeholder="Python, LlamaIndex, FastAPI"
            {...register("techStack")}
          />
          {errors.techStack && (
            <p className="text-xs text-destructive">
              {errors.techStack.message}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="summary">Summary</Label>
        <Textarea
          id="summary"
          rows={2}
          placeholder="Short description shown on project card"
          {...register("summary")}
        />
        {errors.summary && (
          <p className="text-xs text-destructive">{errors.summary.message}</p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="space-y-2">
          <Label htmlFor="githubUrl">GitHub URL</Label>
          <Input
            id="githubUrl"
            placeholder="https://github.com/…"
            {...register("githubUrl")}
          />
          {errors.githubUrl && (
            <p className="text-xs text-destructive">{errors.githubUrl.message}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="demoUrl">Demo URL</Label>
          <Input
            id="demoUrl"
            placeholder="https://…"
            {...register("demoUrl")}
          />
          {errors.demoUrl && (
            <p className="text-xs text-destructive">{errors.demoUrl.message}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="imageUrl">Image URL</Label>
          <Input
            id="imageUrl"
            placeholder="https://…/cover.png"
            {...register("imageUrl")}
          />
          {errors.imageUrl && (
            <p className="text-xs text-destructive">{errors.imageUrl.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="content">Content (Markdown)</Label>
        <div className="grid gap-4 lg:grid-cols-2">
          <Textarea
            id="content"
            rows={14}
            placeholder={"## Overview\nDescribe the project…"}
            className="font-mono text-sm"
            {...register("content")}
          />
          <div className="max-h-[360px] overflow-y-auto rounded-lg border p-4">
            {content ? (
              <Markdown>{content}</Markdown>
            ) : (
              <p className="text-sm text-muted-foreground">
                Live preview appears here…
              </p>
            )}
          </div>
        </div>
        {errors.content && (
          <p className="text-xs text-destructive">{errors.content.message}</p>
        )}
      </div>

      <div className="flex items-center gap-2">
        <Controller
          control={control}
          name="featured"
          render={({ field }) => (
            <Checkbox
              id="featured"
              checked={field.value ?? false}
              onCheckedChange={field.onChange}
            />
          )}
        />
        <Label htmlFor="featured" className="font-normal">
          Featured project (starred badge)
        </Label>
      </div>

      <div className="flex gap-3">
        <Button type="submit" disabled={pending}>
          {pending ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Save className="size-4" />
          )}
          {project ? "Save Changes" : "Create Project"}
        </Button>
        <Button type="button" variant="outline" onClick={() => history.back()}>
          Cancel
        </Button>
      </div>
    </form>
  );
}

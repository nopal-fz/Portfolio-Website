import type { Prisma } from "@prisma/client";
import type { Project } from "@/types/project";

type PrismaProject = Prisma.ProjectGetPayload<object>;

// ponytail: SQLite stores techStack as Json; cast to string[] at the data boundary.
export function toProject(p: PrismaProject): Project {
  return {
    ...p,
    techStack: p.techStack as string[],
  };
}

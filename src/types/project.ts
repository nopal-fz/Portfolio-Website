export const CATEGORY_LABELS = {
  RAG_LLM: "AI & LLM",
  MLOPS: "MLOps",
  DATA_SCIENCE: "Data Science & Analytics",
  AGENTS_BOTS: "Agents & Chatbots",
} as const;

export type Category = keyof typeof CATEGORY_LABELS;

export interface Project {
  id: string;
  title: string;
  slug: string;
  category: Category;
  summary: string;
  content: string;
  techStack: string[];
  githubUrl: string | null;
  demoUrl: string | null;
  featured: boolean;
  imageUrl: string | null;
  createdAt: Date;
  updatedAt: Date;
}

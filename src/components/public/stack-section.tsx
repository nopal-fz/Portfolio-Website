import React from "react";

interface StackCategory {
  title: string;
  skills: string[];
}

const STACK_CATEGORIES: StackCategory[] = [
  {
    title: "Languages & Core",
    skills: ["Python", "SQL", "HTML/CSS", "Bash / Shell"],
  },
  {
    title: "AI, LLM & RAG",
    skills: ["LlamaIndex", "LangChain", "LangGraph", "LangSmith", "PyTorch", "Vector DBs", "HuggingFace"],
  },
  {
    title: "MLOps & Data Engineering",
    skills: ["Apache Airflow", "dbt (data build tool)", "MLflow", "FastAPI", "Docker", "CI/CD", "PostgreSQL"],
  },
  {
    title: "Web & Developer Tools",
    skills: ["Git (Github Actions)", "Linux / Bash", "Tailwind CSS"],
  },
];

export function StackSection() {
  return (
    <section id="stack" className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold tracking-tight md:text-3xl">Technical Stack</h2>
        <p className="text-muted-foreground text-sm md:text-base">
          Tools, frameworks, and technologies I work with to build production-grade AI & data systems.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {STACK_CATEGORIES.map((cat) => (
          <div
            key={cat.title}
            className="rounded-lg border border-border bg-[#161b22] p-5 text-foreground"
          >
            <h3 className="mb-3 font-semibold text-sm text-foreground/90 uppercase tracking-wider">
              {cat.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-border bg-[#161b22] px-2 py-1 font-mono text-xs text-[#b0b0b0]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

import { PrismaClient } from "@prisma/client";
import { CATEGORY_LABELS } from "../src/types/project";
import type { Category } from "../src/types/project";

const prisma = new PrismaClient();

type SeedProject = {
  title: string;
  slug: string;
  category: Category;
  summary: string;
  content: string;
  techStack: string[];
  githubUrl: string;
  featured: boolean;
};

const projects: SeedProject[] = [
  {
    title: "Agentic RAG with LlamaIndex",
    slug: "agentic-rag-llamaindex",
    category: "RAG_LLM",
    summary:
      "Agentic RAG system using LlamaIndex for complex document processing with multi-step reasoning.",
    content: `## Overview
Agentic workflow built on LlamaIndex that turns static retrieval into an autonomous reasoning pipeline: query planning, tool selection, iterative retrieval, and answer synthesis.

## Problem
Standard RAG fails on multi-hop questions requiring evidence gathered across documents.

## Solution
- **Agentic orchestration**: LLM decides retrieval strategy per query
- **Tool use**: search, summarize, compare, and rank tools
- **LlamaIndex core**: index query engines as tools

## Impact
Higher answer accuracy on multi-hop questions vs. single-pass RAG baseline.`,
    techStack: ["Python", "LlamaIndex", "OpenAI", "ChromaDB", "LangChain"],
    githubUrl: "https://github.com/nopal-fz/Agentic-RAG-LlamaIndex",
    featured: true,
  },
  {
    title: "Loan Default Prediction MLOps",
    slug: "loan-default-mlops",
    category: "MLOPS",
    summary:
      "End-to-end ML pipeline predicting loan default risk with experiment tracking, CI/CD, and model deployment.",
    content: `## Overview
Production-grade MLOps pipeline for loan default prediction: from data versioning to monitored model serving.

## Architecture
- **Experiment tracking**: MLflow for run comparison & registry
- **CI/CD**: GitHub Actions triggers train → evaluate → register
- **Deployment**: FastAPI model server + Docker
- **Monitoring**: drift detection on input distributions

## Impact
Reproducible experiments, automated retraining, and auditable model lineage.`,
    techStack: ["Python", "MLflow", "FastAPI", "Docker", "GitHub Actions", "Scikit-learn"],
    githubUrl: "https://github.com/nopal-fz/Loan-Default-Mlops",
    featured: true,
  },
  {
    title: "CRAG Policy UNESA",
    slug: "crag-policy-unesa",
    category: "RAG_LLM",
    summary:
      "Corrective Retrieval-Augmented Generation (CRAG) for answering questions over UNESA academic policy documents.",
    content: `## Overview
CRAG pipeline that corrects retrieval results before generation, reducing hallucinated answers on institutional policy documents.

## Problem
Naive RAG retrieves irrelevant chunks, causing fabricated answers about regulations.

## Solution
- **Retrieval evaluator**: scores chunk relevance
- **Corrective actions**: re-query, web-fallback, or truncate low-confidence retrievals
- **Domain corpus**: UNESA policy and academic documents

## Impact
Significant reduction in hallucinated policy answers vs. vanilla RAG.`,
    techStack: ["Python", "LangChain", "OpenAI", "FAISS", "Streamlit"],
    githubUrl: "https://github.com/nopal-fz/CRAG-Policy-UNESA",
    featured: false,
  },
  {
    title: "Customer Churn Pipeline with dbt",
    slug: "customer-churn-pipeline-dbt",
    category: "DATA_SCIENCE",
    summary:
      "Analytics engineering pipeline in dbt for customer churn modeling, feature warehouse, and business metrics.",
    content: `## Overview
dbt-based analytics pipeline transforming raw customer events into churn-ready feature sets and business KPIs.

## Layers
- **Staging**: raw ingestion, cleaning, dedup
- **Marts**: feature tables + churn cohort metrics
- **Modeling**: churn prediction on top of dbt outputs

## Impact
Documented, tested SQL transformations and a single source of truth for churn analytics.`,
    techStack: ["dbt", "SQL", "Python", "BigQuery", "GitHub Actions"],
    githubUrl: "https://github.com/nopal-fz/Customer-Churn-Pipeline-Dbt",
    featured: false,
  },
  {
    title: "End-to-End Job Matching System",
    slug: "job-matching-system",
    category: "AGENTS_BOTS",
    summary:
      "NLP system matching job postings with candidate resumes using semantic embeddings, end to end.",
    content: `## Overview
End-to-end job matching platform: ingests resumes and job descriptions, embeds them, and returns ranked semantic matches.

## Pipeline
- **Embeddings**: sentence-transformers for resume & JD vectors
- **Matching**: cosine similarity + skill overlap scoring
- **API**: FastAPI serving match results

## Impact
Meaningful match ranking beyond keyword overlap, demoable for HR workflows.`,
    techStack: ["Python", "Sentence-Transformers", "FastAPI", "Pinecone", "Pandas"],
    githubUrl: "https://github.com/nopal-fz/End-To-End-Job-Matching-System",
    featured: false,
  },
  {
    title: "Finance Assistant Bot",
    slug: "finance-assistant-bot",
    category: "AGENTS_BOTS",
    summary:
      "LLM-powered finance assistant for spending analysis, budgeting, and interactive financial advice.",
    content: `## Overview
Chatbot assistant that analyzes transaction history, builds budgets, and answers finance questions conversationally.

## Features
- **Spending analysis**: categorizes transactions, trends
- **Budgeting**: rule-based + LLM-assisted planning
- **Conversational UX**: Telegram/web interface

## Tech
LLM-backed conversation loop with deterministic calculation tools for reliable numbers.`,
    techStack: ["Python", "OpenAI", "FastAPI", "SQLite", "Procfile"],
    githubUrl: "https://github.com/nopal-fz/Finance-Assistant-Bot",
    featured: true,
  },
];

async function main() {
  for (const p of projects) {
    await prisma.project.upsert({
      where: { slug: p.slug },
      update: p,
      create: p,
    });
  }
  const count = await prisma.project.count();
  console.log(`Seeded ${projects.length} projects. Total in DB: ${count}`);
  console.log("Categories:", Object.entries(CATEGORY_LABELS).map(([k, v]) => `${k}=${v}`).join(", "));
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());

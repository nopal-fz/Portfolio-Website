export const PROFILE = {
  name: "Naufal Faiz Nugraha",
  title: "Data Scientist & AI Engineer",
  tagline: "I build ML and LLM systems, then measure whether they actually work before they ship.",
  location: "Sidoarjo, Indonesia",
  email: "naufalfaiznugraha2005@gmail.com",
  links: {
    github: "https://github.com/nopal-fz",
    githubRepos: "https://github.com/nopal-fz?tab=repositories",
    linkedin: "https://www.linkedin.com/in/naufal-faiz-nugraha-867534292/",
    resume: "/resume.pdf",
  },
  about: [
    "I study Data Science at Universitas Negeri Surabaya and have interned as a data analyst at BPS Sidoarjo and Sherpa Academy. The part of the work I care about most comes after a model trains: evaluating it honestly, turning its output into a decision someone can defend, and serving it behind an API that keeps working.",
    "Recently that meant a corrective RAG system over my university's academic handbook, a credit scoring pipeline on 307,511 loan applicants, and the analysis of a real 64,000-customer email experiment.",
  ],
} as const;

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://nopals-fz-portfolio.vercel.app";

export type ExperienceEntry = {
  period: string;
  role: string;
  org: string;
  url?: string;
  description: string;
  tags: string[];
};

// Newest first. Wording follows public/resume.pdf; do not add outcomes that are not on it.
export const experience: ExperienceEntry[] = [
  {
    period: "Aug 2025 — Dec 2025",
    role: "Data Research Analyst Intern",
    org: "Badan Pusat Statistik (BPS) Sidoarjo",
    description:
      "Cleaned, processed and analyzed data in Python and Excel for internal reports. Built an LLM tool that extracts topics from and summarizes news collected in Google Sheets, and a Google Apps Script form that validates data as it is entered.",
    tags: ["Python", "LLM", "Google Apps Script", "Excel"],
  },
  {
    period: "May 2024 — Sep 2024",
    role: "Data Analyst Intern",
    org: "Sherpa Academy",
    description:
      "Worked with project managers to find bottlenecks using Python and Excel dashboards. Wrote pain-gain analyses that helped prioritize three product features, and weekly performance summaries used in sprint planning.",
    tags: ["Python", "Excel", "Product analytics"],
  },
  {
    period: "Aug 2023 — Jun 2027 (exp.)",
    role: "B.Sc. Data Science",
    org: "Universitas Negeri Surabaya",
    description:
      "GPA 3.6 / 4.00. Thesis: comparing Transformer encoders for Indonesian clickbait detection, with failure diagnosis and explainability.",
    tags: [],
  },
  {
    period: "May 2023 — Jun 2023",
    role: "Data Science Bootcamp",
    org: "PKS Digital School",
    description:
      "Python, statistics and machine learning. Final project: K-Means segmentation of 250 real employee records, graded 89/100.",
    tags: [],
  },
];

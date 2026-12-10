export type Project = {
  title: string;
  description: string;
  tags: string[];
  repo: string;
  demo?: string;
};

// Every number must match the linked repository's README.
export const featuredProjects: Project[] = [
  {
    title: "CRAG Policy UNESA",
    description:
      "Question answering over UNESA's academic handbook that cites the page or says “not found”. A 73-question eval in CI exposed a reranker that hurt accuracy; top-1 retrieval rose from 0.78 to 0.95 and correct answers from 55% to 86%.",
    tags: ["RAG", "Qdrant", "Groq", "GitHub Actions"],
    repo: "https://github.com/nopal-fz/CRAG-Policy-UNESA",
    demo: "https://crag-policy-unesa.streamlit.app/",
  },
  {
    title: "Credit Risk Scoring",
    description:
      "Default prediction on 307,511 Home Credit applicants from seven tables. SQL features, a WoE scorecard against LightGBM (test AUC 0.752 vs 0.784), and an approval cutoff chosen by expected profit, with SHAP reasons per applicant.",
    tags: ["DuckDB", "LightGBM", "FastAPI", "Docker"],
    repo: "https://github.com/nopal-fz/Credit-Risk-Scoring",
  },
  {
    title: "A/B Test: Email Campaign",
    description:
      "Which email to send, to whom, and whether it pays, from a real randomized test on 64,000 customers. SRM and balance checks, Holm-corrected effects, CUPED, and an uplift model that lost to a simple rule.",
    tags: ["Experimentation", "Causal inference", "statsmodels"],
    repo: "https://github.com/nopal-fz/AB-Test-Email-Campaign",
  },
];

export const otherProjects: Project[] = [
  {
    title: "AI Research Agent",
    description: "LangGraph agent with a critic loop that writes structured reports",
    tags: [],
    repo: "https://github.com/nopal-fz/AI-Research-Agent",
  },
  {
    title: "Finance Assistant Bot",
    description: "Telegram expense tracker with a web dashboard and an MCP server",
    tags: [],
    repo: "https://github.com/nopal-fz/Finance-Assistant-Bot",
  },
  {
    title: "Sentiment Shadow Deployment",
    description: "Indonesian slang sentiment, with new models tested in shadow first",
    tags: [],
    repo: "https://github.com/nopal-fz/Sentiment-Shadow-Deployment",
  },
  {
    title: "Indonesian Hate Speech Classifier",
    description: "Transformer fine-tuning with calibration, served as an API",
    tags: [],
    repo: "https://github.com/nopal-fz/End-To-End-Indonesia-Hate-Speech-Classification",
  },
  {
    title: "Customer Churn Pipeline",
    description: "dbt star schema feeding a churn model behind an API",
    tags: [],
    repo: "https://github.com/nopal-fz/Customer-Churn-Pipeline-Dbt",
  },
];

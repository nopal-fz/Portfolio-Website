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
    title: "Food Price Early Warning",
    description:
      "Flags which Indonesian provinces are likely to see an unusual food price jump in the next two weeks. 1.6 million prices scraped from Bank Indonesia's PIHPS, with Lebaran survey pauses and typos flagged instead of dropped. Spike thresholds set per commodity, evaluated year by year: LightGBM PR-AUC 0.150 against 0.065 for a momentum baseline, at a 2–4% base rate. Refreshed every working day.",
    tags: ["Scraping", "LightGBM", "Prefect", "FastAPI"],
    repo: "https://github.com/nopal-fz/Food-Price-Early-Warning",
    demo: "https://food-price-early-warning.streamlit.app/",
  },
  {
    title: "Finance Assistant Bot",
    description:
      "Telegram bot that records income and spending from plain chat such as “makan 45rb” or “gajian 5jt”: it detects the amount, category and type, asks before saving, and takes a one-word category fix. Monthly budgets with alerts, scheduled reports, a FastAPI dashboard, and an MCP server so AI agents can query the data.",
    tags: ["Telegram", "FastAPI", "MCP", "Groq"],
    repo: "https://github.com/nopal-fz/Finance-Assistant-Bot",
  },
];

export const otherProjects: Project[] = [
  {
    title: "A/B Test: Email Campaign",
    description: "Real 64,000-customer email test: SRM checks, CUPED, and an uplift model that lost to a simple rule",
    tags: [],
    repo: "https://github.com/nopal-fz/AB-Test-Email-Campaign",
  },
  {
    title: "AI Research Agent",
    description: "LangGraph agent with a critic loop that writes structured reports",
    tags: [],
    repo: "https://github.com/nopal-fz/AI-Research-Agent",
  },
  {
    title: "Credit Risk Scoring",
    description: "Home Credit default model: WoE scorecard vs LightGBM, cutoff set by expected profit",
    tags: [],
    repo: "https://github.com/nopal-fz/Credit-Risk-Scoring",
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

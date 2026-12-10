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
    "I'm a data scientist and AI engineer based in Sidoarjo, Indonesia. I work across the whole life of a model: framing the problem, building the data pipeline, training and evaluating honestly, and shipping it behind an API that keeps working.",
    "Most of my recent work sits in two places: LLM applications that are measured before they ship, and classic data science problems such as risk modeling and experimentation, where a model is only useful once it turns into a decision.",
  ],
  timezone: "Asia/Jakarta",
} as const;

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://nopals-fz-portfolio.vercel.app";

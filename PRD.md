# Product Requirement Document (PRD) - Remake Website Portfolio nopal-fz

## 1. Overview & Objectives
Dokumen ini mendefinisikan kebutuhan sistem untuk remake website portfolio personal milik **nopal-fz** (Data Scientist & AI Engineer). 

**Goal Utama:** 
Sistem menyajikan portfolio interaktif ultra-fast yang memamerkan project AI/ML/MLOps secara profesional dengan estetika **Vercel/Linear-inspired Minimalist (Anti-AI-Slop)**, tanpa section Experience, serta menyediakan **Admin Panel (CMS)** untuk pengelolaan project (CRUD) secara dinamis tanpa perlu deploy ulang code.

---

## 2. Visual & Architectural Principles (Anti-Slop Guidelines)
- **Aesthetic Style:** Dark mode (`zinc-950`), crisp subtle borders (`border-zinc-800`), typography kontras tinggi.
- **Design Guidelines:** Wajib berpatokan pada `.opencode/skills/ui-ux-design/SKILL.md`.
- **No Heavy Effects:** Bebas dari gradient neon ungu/biru, *backdrop-blur* berlebihan, dan animasi particle yang tidak penting.
- **No Work Experience Section:** Fokus penuh dialihkan ke hasil karya teknis, dampak arsitektur, dan metrics.

---

## 3. Scope & Featured Projects (6 Selected Projects)

Website akan memamerkan 6 project unggulan repositori `nopal-fz`:

1. **Agentic-RAG-LlamaIndex**
   - **Kategori:** AI & LLM / Agents
   - **Context Badge:** `R&D / Agentic Workflow`
   - **Repo:** `nopal-fz/Agentic-RAG-LlamaIndex`
2. **Loan-Default-Mlops** (atau `End-To-End-Fraud-Detection-MLOps`)
   - **Kategori:** MLOps
   - **Context Badge:** `Production / MLOps`
   - **Repo:** `nopal-fz/Loan-Default-Mlops`
3. **CRAG-Policy-UNESA**
   - **Kategori:** AI & LLM
   - **Context Badge:** `Academic / Corrective RAG`
   - **Repo:** `nopal-fz/CRAG-Policy-UNESA`
4. **Customer-Churn-Pipeline-Dbt**
   - **Kategori:** Data Science & Analytics
   - **Context Badge:** `Data Engineering`
   - **Repo:** `nopal-fz/Customer-Churn-Pipeline-Dbt`
5. **End-To-End-Job-Matching-System**
   - **Kategori:** AI & LLM / Machine Learning
   - **Context Badge:** `NLP / Vector Search`
   - **Repo:** `nopal-fz/End-To-End-Job-Matching-System`
6. **Finance-Assistant-Bot**
   - **Kategori:** Agents & Chatbots
   - **Context Badge:** `Interactive AI Agent`
   - **Repo:** `nopal-fz/Finance-Assistant-Bot`

---

## 4. Feature Specifications

### A. Landing Page Portfolio (`/` - Public)
1. **Hero Section (`#hero`)**:
   - **Headline & Role:** Naufal Faiz Nugraha (Data Scientist & AI Engineer).
   - **Subheadline:** Direct & professional copy (Machine Learning, RAG Architectures, MLOps, Automated Data Pipelines).
   - **Status Badge:** Pulsing live indicator ("Available for Open Source & Project Collaboration").
   - **CTA Buttons:** `View Projects` (Scrolls to `#projects`) & `Download Resume` (Direct PDF/Link).
   - **Social Links:** GitHub, LinkedIn, Kaggle, Email.
2. **Featured Projects Showcase (`#projects`)**:
   - **Category Filter Tabs:** `All`, `AI & LLM`, `MLOps`, `Data Science & Analytics`, `Agents & Chatbots`.
   - **Project Card Layout:**
     - Title + Context Badge.
     - Problem & Solution Summary.
     - **Technical Impact / Metrics** (e.g., Latency reduction, Accuracy score, Data throughput).
     - Tech Stack Badges (Monospace font, e.g., `Python`, `LlamaIndex`, `dbt`, `FastAPI`).
     - Links: GitHub Repo, Live Demo / Architecture Detail.
3. **Project Detail Modal / Dynamic Page (`/projects/[id]`)**:
   - Detail arsitektur, problem statement, solution, impact metrics, & diagram/video demo.
4. **Technical Stack & Capabilities (`#stack`)**:
   - **Categorized Grid:**
     - *Languages & Core:* Python, SQL, R, TypeScript.
     - *Data Engineering & MLOps:* Apache Airflow, dbt, PostgreSQL, MLflow, Docker.
     - *AI / ML & NLP:* PyTorch, Scikit-Learn, LlamaIndex, LangChain, Vector DBs.
     - *Tools & Infrastructure:* Git, Linux, FastAPI, Next.js, GCP.
   - **Rule:** Dilarang menggunakan skill progress bar persentase (Python 90%, dll).
5. **Contact & Footer (`#contact`)**:
   - **Interactive Email Widget:** One-click copy email to clipboard with Toast Feedback ("Email Copied!").
   - **Simple Contact Form:** Integrasi email notifier / Supabase table.
   - **Footer Minimalis:** Tech stack footprint info & Copyright.

### B. Admin Panel CMS (`/admin`)
1. **Authentication**:
   - Protected route `/admin` menggunakan Auth (Supabase Auth / NextAuth / Prisma Session).
   - Single admin account.
2. **Dashboard Overview**:
   - Stat total project, total category, quick action buttons.
3. **Project Management (CRUD)**:
   - **Create:** Form tambah project baru (Title, Slug, Category, Description, Full Markdown Content, Tech Stack, GitHub URL, Demo URL, Featured status, Context Badge, Impact Metrics).
   - **Read:** Tabel project dengan search & sorting.
   - **Update:** Edit data project yang ada.
   - **Delete:** Hapus project dengan modal konfirmasi.

---

## 5. Non-Functional Requirements
- **Performance:** Lighthouse score ≥ 90 (SEO, Accessibility, Performance).
- **Responsiveness:** Mobile-first, fluid layout di Mobile, Tablet, Desktop.
- **Security:** Protected `/admin` routes & API rate limiting.
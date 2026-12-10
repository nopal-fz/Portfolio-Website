# Portfolio: Naufal Faiz Nugraha

Personal portfolio of a Data Scientist & AI Engineer. A single static page built with Next.js (App Router), TypeScript and Tailwind CSS v4, deployed on Vercel.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Edit content

Everything shown on the page lives in `src/data/`:

| File | Content |
| --- | --- |
| `profile.ts` | Name, title, tagline, about text, links |
| `experience.ts` | Internships, education, bootcamp |
| `projects.ts` | Featured projects and the "More projects" list |

The résumé is `public/resume.pdf`.

## Environment

| Variable | Purpose | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical, Open Graph and sitemap URLs | `https://nopals-fz-portfolio.vercel.app` |

No database or other secrets are needed.

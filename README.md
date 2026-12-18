# ZeloAI — Company Website (Frontend Only)

Service-based company portfolio website for **ZeloAI** — AI agents, websites & apps,
and Meta ad lead engines. Light cream/orange/blue theme matched to the reference
site (zelo-ai-snowy.vercel.app): cream `#FAF9F6`, ink `#111827`, orange `#FF4D00`,
blue `#2F5BFF`, Inter, lowercase `zeloai.` wordmark.

## Structure

- `frontend/` — Vite + React app (**Vercel root directory**)
  - Routes: `/` `/about` `/services` + 3 detail pages, `/work` + project details,
    `/insights` + articles, `/demo` (interactive agent simulation + ROI calculator),
    `/contact` (free-audit slot picker + enquiry), `/privacy` `/terms`
- `docs/AUDIT_AND_BUILD.md` — build notes

No backend and **no environment variables** are needed. The contact form opens the
visitor's email app prefilled to partners@zeloai.com (with a copy-enquiry fallback);
the Live Demo is a clearly-labelled front-end simulation.

## Run locally

```bash
cd frontend
npm install
npm run dev      # local dev
npm run build    # production build
npm run lint
```

## Deploy (Vercel)

1. Replace the contents of the `daksh-stack/zelo-website` repo with these files
   (delete old contents first), commit and push to `main`.
2. Vercel project settings: **Root Directory = `frontend`**, framework Vite
   (auto-detected), no env vars.
3. Vercel auto-redeploys on push.

## Still to supply

Real LinkedIn/X profile URLs (footer currently links the reference site's generic
URLs), WhatsApp number if enquiry-via-WhatsApp is wanted, legal entity details for
Privacy/Terms review, OG share image, analytics.

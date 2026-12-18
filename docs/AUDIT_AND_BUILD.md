# Zelo Website — Audit & Build Report

Date: 18 December 2026. Branch: `master` (head before build: `c33a573`).
No DNS, deployment settings or production infrastructure were changed.

## Audit findings

- **Live site (zelo.co.in, www, Vercel)** positions Zelo as "ZeloAI — AI Agents, Apps & Ad
  Engines": headline "We Build AI Agents, Apps & Ad Engines That Scale Your Revenue on
  Autopilot", three services (AI Automation, Websites & Apps, Instagram & Facebook Ads),
  manual-vs-built-around-you comparison, free 30-minute call CTA. This is the source of truth
  for business/services and is preserved/strengthened.
- **Repository mismatch:** the repo is an EdTech learning app ("Zilo-AI / Tech EdTech Pro") —
  React 19.2 + Vite 8 + react-router-dom 7 + framer-motion + lucide-react + axios + zustand +
  react-query, custom CSS tokens (no Tailwind); FastAPI + async SQLAlchemy + Alembic +
  PostgreSQL + JWT, routers under `/api/v1`. Brand tokens: `--bg-base #0C0E11`,
  `--bg-surface #111418`, steel cyan `--accent #38BDF8`, streak orange `#F97316`,
  Inter + JetBrains Mono, tight radius, hairline borders.
- **Decision:** the marketing company website is now the public site, while **all existing
  authenticated app routes and backend routers are preserved exactly** (`/login`, `/register`,
  `/onboarding`, `/dashboard`, `/roadmap`, `/progress`, `/profile`, `/skill-path/*`, `/squad`,
  `/exam-rescue/*`). A discreet "Sign in" link connects the two. The old EdTech `Landing.jsx`
  file is untouched on disk but no longer routed at `/`.
- **CORS gap found & fixed in code:** `zelo.co.in` / `www.zelo.co.in` were missing from backend
  CORS origins; added. Frontend API base is `VITE_API_BASE_URL || http://localhost:8000/api/v1`.
- **No real contact details exist** in the repo or on the live site (no email, phone, address
  or socials — only placeholder `warrior@example.com` in auth forms). None were invented; the
  enquiry form is the contact channel until Daksh supplies real details.
- References (Wangoes, NineXFold) were used for structure/presentation only; nothing copied.

## What was built

### Frontend (existing stack, JS/JSX, existing tokens — elevated, not rethemed)
Shared `SiteLayout` (sticky nav with active state, polished mobile menu, footer, sign-in link),
code-split public pages, scroll-to-top, reduced-motion respect, focus states, semantic HTML.

| Route | Page |
|---|---|
| `/` | Home: hero + CSS/JSX lead-flow panel, intro, 3 services, manual-vs-Zelo, approach (Discovery→…→Improvement), use-cases, selected work, capabilities, FAQ accordion, final CTA |
| `/about` | Narrative, philosophy, values, how we operate, CTA (no invented founding/team/history) |
| `/services`, `/services/ai-automation`, `/services/websites-apps`, `/services/meta-ads` | Problem, approach, deliverables, capabilities, process, FAQs, related services, enquiry CTA prefilled via `?service=` |
| `/work`, `/work/:slug` (4 items) | Real in-repo learning platform + clearly labelled "system pattern" items per service. No fake clients/metrics/outcomes |
| `/insights`, `/insights/:slug` (5 authored articles) | Categories, search, filter, computed reading time, related articles, share (native share + copy-link fallback) |
| `/contact` | Enquiry form: validation, honeypot, loading/success/error, duplicate-submit guard, posts to backend; honest error if unreachable |
| `/privacy`, `/terms` | Professional layouts, accurate for enquiry data, no invented certifications/address |
| `/404` | Existing page preserved |

SEO: `index.html` title/description/canonical/OG/Twitter/JSON-LD (Organization + WebSite, no
fake address), per-page meta via `usePageMeta`, `frontend/public/robots.txt` (app routes
disallowed) + `sitemap.xml` (20 public URLs). Existing Vercel SPA rewrites kept.

### Backend (existing architecture)
- `POST /api/v1/enquiries` → 201 `{id, status, message}` (no sensitive echo).
- Model `app/models/enquiry.py`, schema `app/schemas/enquiry.py` (email format, length limits,
  service/budget enums, consent required, honeypot field, control-character stripping),
  service `app/services/enquiry_service.py`, router `app/api/v1/enquiries.py`, registered in
  `main.py`; model added to `models/__init__.py` and Alembic `env.py`.
- Duplicate guard: same email+service+message within 10 minutes → 409.
- Rate limit: in-memory 5/hour/IP (**limitation:** per-process, resets on restart, not shared
  across instances — use Redis/edge limiting for multi-instance production).
- Honeypot tripped → 422. Internal errors → generic 503, no internals leaked.
- Alembic migration `a7c3e91b2d40` chained from previous head `5c97ebd826f0`.
- CORS: added `https://zelo.co.in` and `https://www.zelo.co.in` (code only).
- Root `.gitignore` added (node_modules/dist/__pycache__/.env); `frontend/.env.example` added;
  `backend/.env.example` annotated. Note: `frontend/.env` and many `__pycache__/*.pyc` were
  already tracked before this build — left untouched, flagged below.

## Verification (exact commands, sandbox Python 3.12 — repo targets 3.13+)

Frontend:
- `cd frontend && npm ci` — OK (182 packages).
- `npm run build` — **pass** (public pages code-split; main chunk 711 kB / 198 kB gzip carries
  the existing app; Vite >500 kB warning remains from the pre-existing app bundle).
- `npx eslint src/pages/site src/components/site src/data/siteData.js src/App.jsx` — **clean**.
- `npm run lint` (whole repo) — 149 pre-existing problems, **none in new/changed site files**
  (verified by grep). Pre-existing issues were not rewritten.
- `vite preview` smoke: all 20 public/app routes + robots/sitemap returned HTTP 200 with the
  app shell; sitemap contains 20 URLs. **No headless browser was available**, so responsive
  behaviour was verified by CSS breakpoints/code review, not screenshots.

Backend (venv in /tmp, deps from requirements + email-validator via fastapi[standard] + pytest/httpx):
- `pytest tests/ -q` — **8 passed** (schema validation, OpenAPI presence, 201 create, honeypot
  422, duplicate 409, bad payload 422, rate limit 429, migration chaining; DB mocked).
- **Real PostgreSQL 16 verified:** fresh `zelo_test` DB, `alembic upgrade head` ran the full
  chain including `5c97ebd826f0 -> a7c3e91b2d40`; real uvicorn server: `GET /api/v1/health`
  → `{"status":"ok","database":"healthy"}`, enquiry create → 201 with row in DB, identical
  resubmit → 409, honeypot → 422, CORS preflight from `https://zelo.co.in` allowed.
  (TestClient without a server shows asyncpg cross-event-loop pool noise — a test-harness
  artifact, not present under uvicorn.)

## Missing business info Daksh must supply
1. Contact email / phone / WhatsApp and social profiles (none exist in repo/live site).
2. Legal entity name + registered address for Privacy/Terms; legal review of both pages.
3. Real client case studies, testimonials and metrics if/when available (currently honest
   patterns + own product only).
4. Production API URL: set `VITE_API_BASE_URL` in the frontend hosting env to the deployed
   backend `/api/v1` URL, and run `alembic upgrade head` against the production database.
   Until then the live contact form cannot record enquiries (it will show an honest error).
5. Where enquiry notifications should go (email/CRM) — currently stored in DB with
   `status=new`; no notification is sent.
6. Analytics/OG image assets; team/founding details if an About team section is wanted.
7. Pre-existing tracked `frontend/.env` and `__pycache__` files: consider removing from git
   history/index (not done here to avoid deleting tracked files unasked).

## Deployment checklist (no infra changed by this build)
1. Push to `daksh-stack/zelo-ai` `master` (parent agent).
2. Frontend host: confirm build uses `frontend/`, SPA rewrites intact, set `VITE_API_BASE_URL`.
3. Backend host: set `SECRET_KEY`, `DATABASE_URL`, `DEBUG=False`; run `alembic upgrade head`.
4. Submit a real test enquiry on zelo.co.in/contact and confirm the row lands in production DB.
5. Verify `/login` + a protected route still work against the production API.

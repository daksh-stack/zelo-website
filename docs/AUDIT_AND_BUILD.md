# Zelo website — audit & build notes

## Correction applied (2026-12-18)

Zelo is a **service-based company portfolio website only**. An earlier build
mixed in an unrelated EdTech app that lived in the `zelo-ai` repo; this clean
project removes every trace of it: no accounts, no app routes/pages/stores/
API modules, no sign-in links, no learning-platform copy anywhere (verified
by grep — see below). Frontend-only for now; no backend folder.

## Positioning (from live zelo.co.in)

"ZeloAI — AI Agents, Apps & Ad Engines." Headline: "We Build AI Agents, Apps
& Ad Engines That Scale Your Revenue on Autopilot." Three services:
AI Automation, Websites & Apps, Instagram & Facebook Ads. Free 30-minute
call CTA. Brand preserved: dark ink `#0C0E11`, steel cyan `#38BDF8`,
Inter/JetBrains Mono, existing design tokens.

## Selected projects (evidence)

Chosen from Daksh's public GitHub (`github.com/daksh-stack`), verified via
GitHub API 2026-12-18 (name/language/description/root listing). Copy uses
only verifiable facts; no invented clients, metrics or testimonials.

| Project | Evidence | Link |
|---|---|---|
| AdmitLead | TypeScript/React/Vite/Tailwind repo; AI admissions platform; live deployment | admitlead.vercel.app + repo |
| CivicSetu | Repo description: citizens report issues with photos/location, admin verification, reward points (Python) | repo |
| TechSquarers | Django site repo (manage.py/templates/vercel.json); techsquarers.com; founder co-founded it | techsquarers.com + repo |
| Code-Trackr | Repo description: Chrome extension tracking coding progress (JavaScript) | repo |
| AstroHive | Repo description: AI assistant for space missions, OPEA microservices | repo |

Skipped as unverifiable from public metadata: `wangoes-ai-avatar`,
`NineX-Daksh`, `hr-bot` (no description; contents unclear) — add later with
real descriptions if wanted.

Work page also keeps three clearly-labelled **system patterns** (lead-response
system, conversion website system, Meta lead engine) describing what each
service builds — framed as patterns, not client case studies.

## About / founder

Company-voice founder section: Daksh Hardiya, Indore; Co-Founder
TechSquarers; technical writer (Cosmox Blogs); international-conference
research presenter; builds web/AI systems. No student/CV details, no guessed
LinkedIn URL. GitHub linked in footer and About.

## Contact (frontend-only)

No backend, no env vars, no localhost, no fake success. Form validates
(name/email/message/consent, honeypot, service prefill via `?service=`),
then honestly states online submission is coming soon and offers
copy-to-clipboard of the composed enquiry for WhatsApp/email.

## Verification

See delivery report for exact numbers. Checks run: `npm install`,
`npm run build`, `npm run lint`, `vite preview` route smoke (all public
routes + robots/sitemap), forbidden-term grep across `frontend/src`,
`index.html`, `public/` (zero hits for EdTech/app terms), secret scan,
zip contents listing. Responsive verified via breakpoints/code review
(no headless browser in sandbox — screenshots not taken).

## Limitations / next steps

- Enquiry delivery needs a real inbox/WhatsApp number or a hosted backend.
- Production rendering on Vercel untested until Daksh pushes + deploys
  (assistant GitHub/Vercel write access is restricted; Daksh pushes himself).
- Missing info list is in the root README.

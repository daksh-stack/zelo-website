# ZeloAI Website — Audit & Build Notes

## Redesign (2026-12-18)
Daksh rejected the dark theme ("AI slop") and directed matching his reference site
https://zelo-ai-snowy.vercel.app/ — theme and elements. Reference repo
`daksh-stack/zelo-ai-` does not exist (404), so the theme was extracted from the
live site HTML (home/services/work/demo/contact fetched and parsed).

Theme tokens: bg `#FAF9F6`, surface `#FFFFFF`, alt `#F4F1EC`, ink `#111827`,
muted `#4B5563`/`#52525B`, borders `#E5E2DC`/`#E8E4DC`, orange `#FF4D00`
(hover `#E04300`, tint `#FFF3EE`, border `#FFD8CC`), blue `#2F5BFF`
(tint `#EFF6FF`), dark panel `#0B0F19`. Inter, pill buttons, rounded cards,
numbered sections, uppercase eyebrows, orange scroll-progress bar, sticky
blur nav, `zeloai.` wordmark, BOOK FREE AUDIT pill CTA.

Reference elements added: hero AI Agent Hub panel (Score 94/100, inputs,
Booked in 4s), Three Ways services, manual-vs-built comparison, stats band,
services pillars with chat/dashboard/campaign-analytics mocks, Execution Model,
case studies (PropTech AI Assistant, FitScale SaaS, LeadFlow Meta Engine —
Daksh's published reference content, reused at his direction), Live Demo page
(agent simulation state machine + ROI sliders), contact audit booking
(7-day slot picker, qualification form, mailto to partners@zeloai.com +
copy fallback), footer with partners@zeloai.com.

Kept: About (founder section), Insights (5 articles, search/filter), Privacy/Terms,
Selected Projects from GitHub (AdmitLead, CivicSetu, TechSquarers, Code-Trackr,
AstroHive) + system patterns with detail routes, SEO meta/OG/JSON-LD, sitemap
(25 URLs incl. /demo), robots.txt.

Frontend only. No backend, no env vars, no EdTech/app traces, no dark-theme
leftovers (grep-verified; remaining "dashboard/roadmap" hits are reference mock
copy, not the old app).

## Verification
- `npm run build` pass — main bundle ~299 kB / 97 kB gzip, pages code-split,
  CSS 15.4 kB / 3.8 kB gzip.
- `npm run lint` clean.
- `vite preview` smoke: 23/23 routes/files HTTP 200 incl. /demo.
- Responsive via breakpoints/code review; no headless browser in sandbox,
  so no screenshot verification. Production rendering untested until Daksh
  pushes to daksh-stack/zelo-website and Vercel redeploys (root = frontend).

## Missing info (not invented)
Real LinkedIn/X URLs, WhatsApp number, legal entity + legal review,
OG image, analytics, backend/enquiry storage if wanted later.

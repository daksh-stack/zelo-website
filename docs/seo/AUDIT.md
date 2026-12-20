# ZeloAI Technical SEO Audit — 2026-12-20

Site: https://zelo.co.in · Repo: daksh-stack/zelo-website · Stack: React 19 + Vite SPA, React Router, Vercel (frontend/ root). Theme preserved (cream/orange).

## Prioritized issues & status

| # | Issue | Affected | Impact | Priority | Fix | Status |
|---|-------|----------|--------|----------|-----|--------|
| 1 | SPA shell only: crawlers/social saw homepage meta + empty #root for every route | All routes | High — indexing/AEO/GEO | P0 | Build-time prerendering: per-route static HTML with unique title/description/canonical/OG/Twitter/JSON-LD + crawlable fallback content (h1, summary, internal links) React replaces on load (`scripts/prerender.mjs`, route registry `src/data/seo.js`) | ✅ Fixed, verified in dist |
| 2 | Duplicate/generic titles on detail pages | /services/*, /insights/*, /work/* | High | P0 | Central SEO registry, unique keyword-led titles/descriptions per route | ✅ Fixed, seo:check enforces uniqueness |
| 3 | No Service/Article/Breadcrumb/Person schema | Service/insight/about pages | Medium | P1 | JSON-LD graph: Organization, WebSite, Service, Article, BreadcrumbList, Person (founder) | ✅ Fixed, JSON parses in seo:check |
| 4 | No breadcrumb UI | Inner pages | Low-Med | P2 | Breadcrumbs component on service/insight/location pages matching schema | ✅ Fixed |
| 5 | Thin local presence: no Indore page, no location entity signals | / | High (local intent) | P1 | /locations/indore substantive page; Organization address locality/region (no street address invented); footer location line | ✅ Fixed |
| 6 | Missing sub-capability landing pages (WhatsApp, lead management) | /services | Medium | P1 | Two distinct substantive service pages (genuine capabilities, distinct intent — see TOPICAL_MAP cannibalization note) | ✅ Fixed |
| 7 | Placeholder LinkedIn/X footer links (linkedin.com, x.com homepages) | Footer | Medium — entity trust | P1 | Removed until real URLs supplied; GitHub (verified) kept | ✅ Fixed; real URLs still needed |
| 8 | robots.txt minimal; AI crawler policy unstated | /robots.txt | Medium (GEO) | P2 | Explicit allow for search + GPTBot/OAI-SearchBot/ChatGPT-User/ClaudeBot/PerplexityBot/Google-Extended/Applebot-Extended/CCBot; sitemap declared | ✅ Fixed |
| 9 | Sitemap manual, drift risk | /sitemap.xml | Medium | P2 | Generated at build from route registry with lastmod+priority; public copy synced | ✅ Fixed |
| 10 | No llms.txt / entity summary for AI systems | / | Medium (GEO) | P2 | public/llms.txt accurate company/services/pages summary | ✅ Fixed |
| 11 | No analytics/measurement | Site-wide | High (measurement) | P1 | GA4 env-gated code (VITE_GA4_ID), event helper; GSC/Bing steps in ANALYTICS_SETUP.md | ⚠️ Code ready; account access needed |
| 12 | 404 returns SPA shell with 200 via rewrite (soft 404 for unknown paths) | Unknown URLs | Medium | P2 | Prerendered known routes serve real files; unknown paths still rewrite to /index.html → React 404 page. True 404 status needs Vercel routing change risking SPA fallback; documented, not forced | ⚠️ Documented |
| 13 | Bundle: main ~305 kB / ~99 kB gzip (framer-motion), pages code-split 5–11 kB | All | Low-Med (CWV) | P2 | Already code-split; fonts display=swap + preconnect; no images to lazy-load (no <img> in src — alt audit: none needed); OG via /api/og | ✅ Assessed; monitor CWV in GSC/PSI |
| 14 | FAQPage schema temptation | FAQ sections | — | — | Deliberately NOT added: Google restricts FAQ rich results largely to gov/health authority sites; FAQs remain visible AEO content without schema chasing | ✅ Decision documented |
| 15 | Orphan risk for new pages | /locations/indore, sub-services | Medium | P2 | Linked from footer, services page, home prerender links, insight articles, sitemap | ✅ Fixed |

## Rendering decision
Prerendering chosen over SSR/Next migration: smallest effective change, works with Vercel static hosting, existing rewrites kept (cleanUrls + SPA fallback excluding /api/), /api/og untouched. Verified: dist/<route>/index.html contains unique meta + h1 + summary + internal links without JS; `npm run seo:check` passes.

## Performance basics (measured locally)
- Production build passes; main JS ~305 kB (gzip ~99 kB), CSS ~20 kB (gzip ~5 kB), route chunks 5–11 kB.
- No raster images in page content; favicon SVG; OG PNG served by function.
- Real Core Web Vitals need PageSpeed Insights/CrUX after deploy — see ANALYTICS_SETUP.md. No invented scores.

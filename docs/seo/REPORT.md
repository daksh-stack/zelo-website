# ZeloAI SEO / AEO / GEO Report — 2026-12-20

No rankings, citations or traffic are promised or claimed. Volumes/difficulty not measured (needs Keyword Planner/Search Console).

## A. Technical SEO
- Audit: docs/seo/AUDIT.md (15 prioritized issues).
- Fixed: build-time prerendering (32 routes, unique meta/canonical/OG/Twitter/JSON-LD + crawlable fallback content), central SEO registry (src/data/seo.js), breadcrumbs UI+schema, generated sitemap (32 URLs, lastmod/priority), robots with explicit AI-crawler allows, llms.txt, placeholder social links removed, GA4 env-gated code.
- Structured data: Organization (Indore locality only, no street address/reviews), WebSite, Service ×5, Article ×9, BreadcrumbList, Person (founder). FAQPage schema deliberately not added (eligibility).
- Performance: main JS 348 kB / gzip 113 kB (was 299/97 before article batch — content now in bundle; route chunks code-split), CSS ~20 kB/gzip 5 kB, fonts display=swap, no page images. Real CWV needs PSI/CrUX post-deploy.
- Soft-404 limitation documented in AUDIT.md #12.

## B. Keyword research
- docs/seo/KEYWORDS.md: 70 keywords, intent/cluster/commercial/geo/priority/target URL/format; all volumes "not measured".
- docs/seo/COMPETITORS.md: 8 profiled real competitors + gaps (WhatsApp follow-up table stakes, published pricing norm, city pages/GBP norm).
- docs/seo/TOPICAL_MAP.md: pillars, cannibalization decisions.

## C. Website implementation
- New pages: /locations/indore, /services/whatsapp-automation, /services/lead-management-automation.
- Improved: metadata all routes, internal linking (footer/services/insights), breadcrumbs, entity-consistent brand copy.
- Files changed: frontend/src/data/seo.js (new), siteData.js, App.jsx, main.jsx, analytics.js (new), components/Breadcrumbs.jsx (new), SiteLayout.jsx, usePageMeta.js, pages/Services.jsx, Insights.jsx, Indore.jsx (new), styles/site.css, scripts/prerender.mjs + seo-check.mjs (new), package.json, vercel.json, public/robots.txt, sitemap.xml, llms.txt (new), docs/seo/* (new). /api/og untouched.

## D. AEO
- 4 new answer-first articles published in Insights: AI automation cost in India (sourced planning bands cited, framework), AI agents vs chatbots, automate Meta lead follow-up, processes SMEs can automate first. Author Daksh Hardiya, Article schema, internal links.
- FAQ sets enriched on service pages (cost/budget/follow-up questions); full AEO FAQ drafts in docs/seo/content-drafts/AEO_FAQS.md.

## E. GEO
- Entity consistency: ZeloAI / Zelo AI Automation, Indore, partners@zeloai.com, GitHub sameAs only (verified); llms.txt; robots AI-crawler allows.
- Baseline (GEO_MONITORING.md): brand searches currently surface Zelo Electric / unrelated products; zelo.co.in absent — entity collision is the #1 risk. 18-prompt monthly monitoring framework included. No citation guarantees.

## F. Content plan
- docs/seo/CONTENT_PLAN_90DAY.md: 90-day calendar, 4 articles/month, LinkedIn/video concepts, case studies only with evidence.
- Case-study framework: existing published case studies + GitHub projects kept as-is; no new metrics invented.

## G. Analytics
- Code ready (env-gated GA4). GSC/GA4/Bing/GBP account steps in ANALYTICS_SETUP.md + LOCAL_SEO.md. Baseline: none measured yet.

## H. Deployment
- NOT pushed (parent pushes to daksh-stack/zelo-website main; Vercel auto-redeploys, frontend root, cleanUrls + SPA fallback, /api/og preserved).
- Verified locally: build pass, lint clean, seo:check pass (32 routes), preview smoke 200s incl. new routes/robots/sitemap/llms.txt, dist HTML meta/content without JS.

## I. Remaining / blocked
- Needs Daksh: GSC/GA4/Bing account setup, GBP eligibility + phone/WhatsApp + hours, real LinkedIn/X URLs, legal entity details, case-study evidence/permissions, pricing guidance if he wants published ranges.
- Recommended next: push → verify live prerendered HTML + /api/og → GSC sitemap submission → GBP/directory entity building (LINK_BUILDING.md) → monthly GEO prompt test + content cadence.

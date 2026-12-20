# Analytics & Search Console Setup — ZeloAI

Code-side is ready. Account-side steps need Daksh's Google/Microsoft accounts (no access available to the agent; nothing invented).

## Code-side (done)
- GA4 loader env-gated: set `VITE_GA4_ID=G-XXXXXXXXXX` in Vercel → Project → Settings → Environment Variables, redeploy. No ID hardcoded (`frontend/src/analytics.js`).
- `trackEvent(name, params)` helper available for CTA/contact events once GA4 is live.
- Sitemap: https://zelo.co.in/sitemap.xml (generated at build). Robots declares it. OG image: https://zelo.co.in/api/og.

## Google Search Console (Daksh, ~10 min)
1. search.google.com/search-console → Add property → Domain → `zelo.co.in`.
2. Verify via DNS TXT record at your registrar (Google shows the exact value).
3. Sitemaps → submit `sitemap.xml`.
4. URL Inspection → test `/`, `/services/ai-automation`, `/locations/indore` → Request indexing.
5. Weekly: Queries + Pages reports; record baseline impressions/clicks/position in REPORT.md. This unlocks real keyword data to replace "not measured" in KEYWORDS.md.

## GA4 (Daksh, ~10 min)
1. analytics.google.com → Create property "ZeloAI" → Web stream `https://zelo.co.in`.
2. Copy Measurement ID (G-…) → Vercel env `VITE_GA4_ID` → redeploy.
3. Mark key events: contact email click, audit CTA click, demo interaction (wire via trackEvent after ID exists).
4. Link GA4 ↔ Search Console (Admin → Product links).

## Bing Webmaster Tools (~5 min)
1. bing.com/webmasters → Import from Google Search Console (fastest) or verify manually.
2. Submit sitemap; check IndexNow option.

## Performance baseline
- PageSpeed Insights (pagespeed.web.dev) for `/` and `/services/ai-automation`, mobile + desktop; record LCP/INP/CLS. No scores claimed until measured there.
- Local bundle: main JS ~305 kB / gzip ~99 kB, CSS ~20 kB / gzip ~5 kB, route chunks code-split.

## Blocked on access/info
GSC, GA4, Bing, GBP: account access. LinkedIn/X URLs, WhatsApp/phone, business hours, legal entity: business info from Daksh.

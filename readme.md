# Zelo — Company Website

Zelo is a **service-based technology company**. We build AI agents, websites &
apps, and Instagram/Facebook ad engines that turn clicks into booked clients —
custom systems designed around how a business already works.

This repository is the company portfolio website only (frontend). There is no
user-account product in this codebase.

## Structure

```
frontend/          Vite + React 19 site (Vercel root directory)
  src/pages/       Home, About, Services, Work, Insights, Contact, Legal
  src/components/  SiteLayout (nav/footer), usePageMeta (SEO)
  src/data/        siteData.js — services, projects, articles (single content source)
  src/styles/      tokens.css (brand), global.css (base), site.css (site)
  public/          robots.txt, sitemap.xml, favicon.svg
docs/AUDIT_AND_BUILD.md
```

Brand: dark ink `#0C0E11`, steel cyan `#38BDF8`, Inter + JetBrains Mono.

## Routes

`/`, `/about`, `/services`, `/services/:slug` (ai-automation, websites-apps,
meta-ads), `/work`, `/work/:slug` (selected projects + system patterns),
`/insights`, `/insights/:slug`, `/contact`, `/privacy`, `/terms`, `/404`.

## Run locally

```bash
cd frontend
npm install
npm run dev        # http://localhost:5173
npm run build      # production build
npm run lint
npm run preview    # preview the production build
```

**No environment variables are needed.** The site is fully frontend-only.

## Contact form (frontend-only, for now)

There is no backend yet, so the form does **not** pretend to send anything:
it validates the enquiry, then shows "online submission coming soon" with a
**Copy enquiry** button so the visitor can paste it into WhatsApp or email.
When a backend/inbox is ready, wire `onSubmit` in
`frontend/src/pages/Contact.jsx` to the real endpoint (or a `mailto:` with a
real address) and update the copy.

## Deploy on Vercel

1. Import this repository in Vercel.
2. **Root Directory: `frontend`** (framework preset: Vite, auto-detected).
3. No env vars. Deploy. `frontend/vercel.json` handles SPA route rewrites,
   so deep links and refresh work.

## Replacing the old repo contents (daksh-stack/zelo-website)

The current repo contains an older mixed codebase. Replace it wholesale:

```bash
git clone https://github.com/daksh-stack/zelo-website.git
cd zelo-website
# delete everything except .git
git rm -r --cached . >/dev/null 2>&1; rm -rf frontend backend docs readme.md .gitignore
# copy this project's files in (frontend/, docs/, README.md, .gitignore)
cp -r /path/to/zelo-website-clean/* .
git add -A
git commit -m "Zelo company website: clean frontend-only portfolio site"
git push origin main
```

Vercel (root = `frontend`) auto-redeploys on push. Success signal: the
production URL shows the new homepage and `/work/admitlead` loads directly.

## Missing business info (supply when ready — nothing invented)

- Contact email / phone / WhatsApp number (enables real form delivery)
- Social profiles (LinkedIn etc. — GitHub is already linked in the footer)
- Legal entity name/address + legal review of Privacy/Terms
- Real client case studies/testimonials (Work page currently shows founder
  projects + clearly-labelled system patterns, no invented clients/results)
- OG share image, analytics ID

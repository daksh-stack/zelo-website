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

## QA fix log (Z-01–Z-20)

The QA report was written against an older dark-theme zip; the cream/orange
reference theme had already replaced it (commit f778f9a), so the theme mismatch
is resolved and was not reverted. Remaining items fixed in this pass:

- Z-01/Z-02/Z-03 Contact: no submission is claimed. Primary action is
  "Open email app to send" (prefilled mailto to partners@zeloai.com) plus
  "Copy enquiry"; notice is neutral (not green success) and states nothing is
  sent from the page and we reply by email only once an email is received.
- Z-04/Z-08 Booking honesty: slot picker is a *preferred* slot to be confirmed
  by email, not a confirmed booking (stated on the page, in the email text,
  in Demo copy and in Terms). Hero Agent Hub is captioned "Illustrative demo".
- Z-05/Z-06/Z-07 Hero animation: SVG connection network (Instagram/Website/
  WhatsApp → AI hub → Meeting/CRM) with animated dashes + moving particles,
  floating 0.0s→4.0s booking timer, lead score count-up to 94/100.
  `prefers-reduced-motion` gets a static final state.
- Z-09/Z-11 OG image: `frontend/public/og-image.png` (1200×630, referenced by
  og:image/twitter:image, `summary_large_image`) plus `og-image.svg` source.
  PNG is referenced because some crawlers ignore SVG OG images.
- Z-10 Per-page meta: `usePageMeta` updates title/description/OG/canonical
  client-side; `index.html` carries correct default (home) meta + OG image.
  Limitation: crawlers that don't run JS see home meta on every route.
  Proper fix is prerendering/SSG per route — deliberately not added (no new
  deps, frontend-only scope); revisit if social sharing per page matters.
- Z-12 Fonts: Inter loaded via Google Fonts `<link>` (display=swap,
  preconnect) in index.html; JetBrains Mono is not used anywhere and no mono
  declaration remains.
- Z-13/Z-14/Z-15 Privacy/Terms rewritten to match reality: frontend-only,
  nothing transmitted/stored by the site, no database/analytics configured,
  deletion/access requests by email to partners@zeloai.com, retention only
  for emails received; Terms cover preferred-slot, illustrative demo/ROI and
  case-study figures. No invented legal entity.
- Z-16 Footer: 2-column at intermediate widths (641–1100px), 1-column mobile.
- Z-17 Mobile CTAs: equal flex width, centred, min-height 52px.
- Z-18 Form buttons: disabled + aria-busy + label change during copy/mailto.
- Z-19 Buttons: active/pressed states. Z-20 Focus: 3px orange
  `:focus-visible` outline on links/buttons/inputs/radios.

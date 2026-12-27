# Zelo — Cinematic "Doomsday Protocol" Redesign Plan (planning only, 2026-12-27)

## Verdict up front
Do it, but as an ORIGINAL cinematic villain-energy identity ("Doomsday Protocol"), not literal DC Doomsday artwork / Marvel Doctor Doom likeness, and not a clone of tharunspeaks.in or infograins.com. Reasons: (1) DC/Marvel character use on a commercial agency site = trademark/copyright takedown + ad disapproval risk, and it makes Zelo look like a fan page to high-ticket buyers; (2) cloning references = same problem + generic. Steal the grammar: tharunspeaks = dark trailer energy, massive type, motion; infograins = corporate IA, service depth, trust/stats/process. Original spiked-monolith / red-eye / cracked-earth motif gives the same feeling and is ownable.

Note: "Doomsday" the spiked monster is DC; Avengers: Doomsday's villain is Doctor Doom (Marvel). The plan uses neither likeness — it uses the word/concept "doomsday" generically (unstoppable force) + original art.

## Positioning
"Manual work's doomsday." Zelo = inevitable force that destroys dead leads, slow follow-up, repetitive ops. Friendly-menacing: terrifying to inefficiency, safe for the client. Every spectacle beat ends in a conversion beat (CTA / proof / demo).
Audience split: hero+home = spectacle; services/work/insights/contact keep SEO content + clarity under the skin (prerendered 32 routes must not regress).

## Visual language
- Palette: void black #050607, charcoal #0B0F19 (existing), bone #EDE6DA, ember orange #FF4D00 (existing brand CTA), blood red #FF0033 sparingly (eyes/cracks only), electric blue #2F5BFF (existing, AI/data). Orange stays CTA colour so brand equity + ads/creatives still match.
- Type: display grotesk (e.g. Clash Display / Space Grotesk / Archivo Expanded) huge uppercase tight; Inter body (existing). Mono for HUD labels ("PROTOCOL 01", timers).
- Motifs (original): cracked ground plane, bone-spike monolith silhouette, twin red eye-glow in darkness, ember particles, smoke/fog gradients, HUD frames, scanlines sparingly, seismic shake on impact moments only.
- Character: original "Zelo entity" — abstract spiked monolith/creature silhouette, never DC Doomsday's face/body. Silhouette + eyes > full body (cheaper, scarier, mobile-safe, legally clean).

## Emotional arc (home scroll = trailer)
1. Cold open (hero): darkness, eyes ignite, ground cracks, headline slams: "MANUAL WORK ENDS HERE." Sub: AI agents/apps/Meta lead systems. CTA Book Free Audit + Watch the demo. Agent Hub as containment unit.
2. Threat (pain): dead leads, 3-hour replies, Excel chaos — before/after split (reuse ad creative concept), scroll-wipe.
3. Arsenal (services): 3 protocols (AI Agents / Web & Apps / Meta Lead Systems) + WhatsApp + Lead Mgmt; cards crack/glow on hover, each links to existing service pages.
4. Proof of destruction (work/stats): counters with impact, case cards, GitHub projects. No invented metrics — existing published numbers only, labelled.
5. Live demo: Agent Hub in containment frame, 4s booking sequence, ROI calculator.
6. Process: awakening sequence 01 Audit → 02 Build → 03 Automate → 04 Scale (sticky scroll).
7. Insights teaser + FAQ (AEO content preserved).
8. Final CTA: eyes in dark, "ACTIVATE THE PROTOCOL" + contact/WhatsApp/booking.

## Motion system
- Lenis smooth scroll + GSAP ScrollTrigger (pin/scrub sparingly), Framer Motion for component micro-interactions (already in stack).
- Signature moments (max 5, budget spectacle): eye-ignite hero, crack-split headline, before/after wipe, counter impact-shake, final CTA eyes. Everything else: fast reveals 300-600ms.
- Canvas ember particles (custom, capped), parallax layers, magnetic CTA, cursor glow desktop only.
- Reduced-motion + mobile: static poster frames, no pinning, particles off, eyes + type carry it.
- Sound: none autoplay; optional muted toggle only if Daksh wants.

## Tech plan (no framework migration)
Keep React+Vite+React Router + prerender pipeline (SEO equity). Add GSAP + Lenis only. No Next.js/Three.js unless a later phase proves need — 2D layered art + canvas achieves 90% at 10% cost/perf risk. Spline/3D = phase 2 experiment on hero only, lazy-loaded, poster fallback.
Performance budget: LCP <2.5s mobile, hero art WebP/AVIF + poster, JS budget, animations transform/opacity only, pause offscreen, test mid-range Android.
Accessibility: contrast on dark, focus states, aria, reduced motion, no text baked into images for key copy.

## IA / SEO guardrails
All 32 routes, titles, schema, sitemap, internal links preserved; redesign = skin + home experience first, inner pages themed progressively. Canonical www. Contact conversion: WhatsApp + booking link needed before launch (still missing inputs). Analytics/GA4 env-gated already.

## Phases
0. Decisions (this plan): aggression level, character form (silhouette recommended), copy voice, WhatsApp/booking inputs.
1. Moodboard + key art concepts (3 hero directions) + type/colour tokens.
2. Home prototype (hero + 2 sections) on preview branch, mobile perf check, Daksh visual approval.
3. Full home build + motion system.
4. Inner-page theme pass (services/work/about/contact/demo/insights).
5. QA: routes/SEO check/prerender, Lighthouse, reduced-motion, cross-device; push main only after approval.

## Risks
- IP: literal character/clone = takedown, ad rejection, trust loss with high-ticket/foreign buyers.
- Conversion: too much horror/aggression can scare B2B buyers; keep menace aimed at inefficiency, CTAs/proof always visible.
- Perf/SEO regression if spectacle bloats bundle or breaks prerender — guarded by budgets + seo:check.
- Brand mismatch: ads/logo/OG currently cream/orange; launch needs matching creative refresh (logo dark version exists).

## Open decisions for Daksh
1. Aggression: silhouette+eyes (recommended) vs full original creature vs abstract cracks/energy only?
2. Scope first release: home-only spectacle + themed inners, or full-site at once?
3. Copy: keep current headline or "Manual work ends here" direction?
4. Inputs: WhatsApp number, booking link, LinkedIn/X (still pending) — needed for conversion layer.

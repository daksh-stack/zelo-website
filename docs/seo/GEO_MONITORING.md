# Zelo — GEO / AI-Search Monitoring

**Date:** 2026-12-20. GEO = being accurately represented/cited in AI answers (ChatGPT, Claude,
Perplexity, Gemini/AI Overviews). **No citation or ranking is guaranteed by any of this** — it is
hygiene + measurement. Current `robots.txt` (frontend/public): `User-agent: * / Allow: /` + sitemap —
i.e. all crawlers currently allowed.

## 1. Baseline brand check (web search, 2026-12-20) — honest result
Searched exactly: `Zelo AI Indore`, `zelo.co.in`, `ZeloAI automation`.

| Query | What actually appeared | Zelo (zelo.co.in) present? |
|---|---|---|
| Zelo AI Indore | Zelp (Indore healthcare AI, LinkedIn); ZELO electric scooter dealer posts in Indore (S.S. Enterprises); an unrelated "Zelo AI" productivity/workspace product (16VC cohort, LinkedIn/Threads) | **No** — not in returned results |
| zelo.co.in | Zelo Electric scooters (zeloelectric.in, ZigWheels price pages); Zolo (formerly Zelo) co-living history; Tracxn Zolo profile | **No** — domain itself did not surface; brand is owned by EV/co-living entities in search |
| ZeloAI automation | The unrelated Zelo AI productivity product's LinkedIn/Instagram posts exclusively | **No** |

**Interpretation:** Zelo the Indore service company currently has effectively **zero brand-entity
presence** in web search, and "Zelo"/"ZeloAI" are contested names (EV scooters in Indore itself,
plus a productivity startup). This is the single biggest GEO/SEO risk. Fixes are entity-building,
not tricks: consistent qualified naming ("Zelo — AI Automation, Indore" / zelo.co.in), Organization
schema with `sameAs` to real profiles, GBP (see LOCAL_SEO.md), directory profiles (LINK_BUILDING.md),
and indexable pages that state founder (Daksh Hardiya), city, services and email
(partners@zeloai.com) in plain text. Note the email domain (zeloai.com) differs from the site domain
(zelo.co.in) — keep both stated together wherever the brand is described, so entities merge correctly.
Re-run this baseline monthly and log it in §4's table format.

## 2. Brand entity consistency checklist
Canonical facts (single source of truth — use verbatim everywhere):
- Name: **Zelo** (qualified as "Zelo AI Automation" / "Zelo, Indore" where ambiguity is possible)
- Website: https://zelo.co.in · Email: partners@zeloai.com · Founder: Daksh Hardiya
- Base: Indore, Madhya Pradesh, India · Services: AI Automation / AI Agents; Websites & Apps;
  Instagram & Facebook (Meta) Ads lead systems with automatic follow-up
- One-line description (reuse): "Zelo is an Indore-based service company building AI agents and
  automation, websites and apps, and Meta ad lead systems with instant follow-up for growing businesses."

Checklist:
- [ ] Homepage title/H1/schema state name + service + Indore together (disambiguation from Zelo Electric)
- [ ] Organization + WebSite + founder Person schema; `sameAs` only to profiles that really exist
- [ ] About page names founder, city, services, email in crawlable text
- [ ] Footer/contact: same email, city, service list on every page
- [ ] GBP, LinkedIn company page, Instagram, directories: identical name/description/URL/email
- [ ] No alternate spellings ("ZeloAI" as company name, "Zelo.ai") unless Daksh decides otherwise —
      note email domain zeloai.com already creates a variant; explain it on contact page if needed
- [ ] OG/social metadata uses same name + description
- [ ] llms.txt: optional, unstandardised — if added, keep it factual and identical to the above;
      do not treat it as a ranking lever

## 3. AI crawler robots guidance (official docs, checked 2026-12-20)
Key distinction every vendor now makes: **training crawlers ≠ search/answer crawlers.** Blocking
training does not require blocking AI search, and vice versa.

| Token | Operator | Purpose | Effect of `Disallow: /` |
|---|---|---|---|
| GPTBot | OpenAI | Collects content that may train foundation models | Opts out of training; ChatGPT search unaffected |
| OAI-SearchBot | OpenAI | Index for ChatGPT search | Pages not surfaced in ChatGPT search |
| ChatGPT-User | OpenAI | Fetches page when a user asks | May not honour robots.txt (user-initiated) |
| ClaudeBot | Anthropic | Collects content that may train models | Excludes future content from training sets |
| Claude-SearchBot | Anthropic | Indexes for Claude search | Not indexed for Claude search |
| Claude-User | Anthropic | User-directed fetch | Claude can't retrieve content for questions |
| PerplexityBot | Perplexity | Surfaces/links sites in Perplexity results; stated not for foundation-model training | Not surfaced in Perplexity results |
| Perplexity-User | Perplexity | User-requested fetch | Generally ignores robots.txt (user-initiated) |
| Google-Extended | Google | **Control token, not a crawler** (no own user-agent): governs Gemini training + grounding in Gemini Apps/Vertex | Content not used for that training/grounding; **no effect on Google Search inclusion/ranking** (Google's statement) |
| CCBot | Common Crawl | Open web-crawl archive anyone can download | Pages excluded from future Common Crawl archives |
| Googlebot | Google | Google Search indexing | Out of Google Search (do not block) |

Sources: OpenAI crawler overview (developers.openai.com/api/docs/bots, as cited in
https://clawdecade.com/crawlers/gptbot/ and https://verifieddr.com/blog/gptbot-robots-txt);
Anthropic/Perplexity split summarised from vendor docs at
https://www.postbing.com/blog/claudebot-claude-searchbot-perplexitybot and
https://ipapi.gr/blog/claudebot-perplexitybot-ip-addresses;
Google-Extended official page https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers;
CCBot via https://seo-geo-glossary.com/en/glossary/google-extended/ (Common Crawl docs).
Re-check vendor pages before editing robots.txt — tokens change.

**Recommendation for Zelo (decision for Daksh):** as a small service company that *wants* to be
found and accurately described, the default `Allow: /` for all is defensible and simplest.
If training opt-out is preferred while keeping AI-search visibility, the documented pattern is:

```
User-agent: GPTBot
User-agent: ClaudeBot
User-agent: Google-Extended
User-agent: CCBot
Disallow: /

User-agent: *
Allow: /

Sitemap: https://zelo.co.in/sitemap.xml
```

(Search/answer bots — OAI-SearchBot, Claude-SearchBot, Claude-User, PerplexityBot, Googlebot —
fall through to `*` and stay allowed. Note Google-Extended also covers Gemini grounding, so
blocking it trades away Gemini-app grounding eligibility.) Either way: robots.txt is a request,
not access control, and **no setting guarantees citation**.

## 4. Prompt-test framework
Run monthly (same prompts, fresh sessions, note location/language settings). Record verbatim
whether Zelo appeared, accuracy, cited source, competitors named, and the opportunity/action.

| Date | Platform | Query/prompt | Zelo appeared? (Y/N) | Accurate? | Source link cited | Competitors named | Opportunity / action |
|---|---|---|---|---|---|---|---|
| 2026-12-20 | Web search (baseline) | Zelo AI Indore | N | — | — | Zelp; Zelo Electric | Entity building (§1–2) |
| 2026-12-20 | Web search (baseline) | zelo.co.in | N | — | — | Zelo Electric; Zolo | Indexing + schema + profiles |
| 2026-12-20 | Web search (baseline) | ZeloAI automation | N | — | — | Zelo AI (productivity) | Qualified naming everywhere |

### Test prompts (18)
Brand/entity:
1. What is Zelo in Indore? 2. Who founded Zelo (zelo.co.in)? 3. What services does Zelo AI automation offer?
4. How do I contact Zelo in Indore? 5. Is Zelo in Indore the same as Zelo Electric scooters?
Category/commercial:
6. Best AI automation agency in Indore 7. AI automation company in Indore for small business
8. Who can set up WhatsApp automation for my business in Indore?
9. Meta ads agency in Indore that also does lead follow-up
10. Website development company in Indore for lead generation
11. AI automation agency in India for coaching institutes
12. WhatsApp chatbot agency India pricing
Problem-based:
13. My Meta ad leads go cold because follow-up is slow — who can fix this in India?
14. How do I reply to leads instantly after hours?
15. Agency to automate lead follow-up on WhatsApp and CRM in Madhya Pradesh
Comparison/criteria:
16. What should I look for in an AI automation agency in Indore?
17. AI agent vs chatbot for lead qualification — which do I need?
18. How much does AI automation cost for a small business in India?

Score each run: appearance rate (brand prompts vs category prompts separately), accuracy errors to
fix at source (usually missing/inconsistent entity facts), and which competitor pages get cited —
then improve Zelo's corresponding page's clarity/evidence. Never fabricate mentions, reviews or
listings to influence answers.

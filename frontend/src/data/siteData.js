/* Zelo public website content.
   Source of truth: live zelo.co.in positioning (AI agents, apps, Meta ad engines).
   No invented clients, metrics, testimonials, team members or statistics. */

export const SERVICES = [
  {
    slug: 'ai-automation',
    num: '01',
    name: 'AI Automation',
    short: 'Custom AI agents and workflows that reply to leads, book meetings, and run your follow-ups 24/7.',
    problem:
      'Leads arrive while your team is busy, asleep, or offline. Replies take hours, follow-ups depend on memory, and enquiries get lost between inboxes, spreadsheets and chat apps. By the time someone responds, the customer has often already spoken to a competitor.',
    approach:
      'We map how enquiries actually move through your business today, then build an agent and workflow layer around that process — not a generic chatbot bolted onto your website. The system qualifies, replies, books and follows up, and hands over to a human the moment a conversation needs judgement.',
    deliverables: [
      'Lead-response agent for your website, ads and messaging channels',
      'Qualification questions designed around how you actually sell',
      'Meeting booking wired into your calendar and CRM',
      'Automatic follow-up sequences for leads that go quiet',
      'Human handover rules, so your team steps in at the right moment',
      'A clear log of every conversation and action the system takes',
    ],
    capabilities: [
      'AI agents', 'Workflow automation', 'CRM integration', 'Calendar booking',
      'WhatsApp & web chat flows', 'Follow-up sequences', 'Lead qualification',
    ],
    process: [
      ['Audit', 'We trace your current lead journey and find where enquiries stall or disappear.'],
      ['Design', 'We design the agent’s questions, tone, handover rules and integrations with you.'],
      ['Build', 'We build and connect the agent to your channels, calendar and CRM.'],
      ['Test', 'We run real scenarios through it — edge cases included — before it meets a customer.'],
      ['Improve', 'We review conversations and tighten responses, qualification and follow-ups.'],
    ],
    faqs: [
      ['Will the agent sound like a robot?', 'It is written around your business, your services and your tone, and it is designed to hand over to a person rather than improvise when a question is outside what it should answer.'],
      ['What happens when a lead needs a human?', 'Handover rules are part of the design. Pricing negotiations, complaints and anything sensitive can be routed straight to your team with the full conversation attached.'],
      ['Do we need to change our existing tools?', 'Usually not. The point is to connect the tools you already use — calendar, CRM, inbox, spreadsheets — so leads stop falling between them.'],
    ],
  },
  {
    slug: 'websites-apps',
    num: '02',
    name: 'Websites & Apps',
    short: 'Fast, good-looking websites and mobile apps that turn visitors into customers.',
    problem:
      'A slow, unclear website quietly taxes every campaign you run. Visitors cannot tell what you offer, cannot find the next step, or give up on mobile — and the enquiries you paid to attract never arrive.',
    approach:
      'We design and build around one question: what should a visitor do next, and what is stopping them? Clear positioning, fast pages, honest content, and an enquiry path that is short, obvious and connected to your follow-up system from day one.',
    deliverables: [
      'A fast, responsive marketing website or web app',
      'Service pages that explain the problem, the offer and the next step',
      'Enquiry forms wired into your CRM and follow-up workflow',
      'Technical SEO foundations: metadata, sitemap, structured data, clean URLs',
      'Analytics-ready structure so you can see what converts',
      'A maintainable codebase your team can actually update',
    ],
    capabilities: [
      'React web apps', 'Mobile-first design', 'Landing pages', 'Enquiry & booking flows',
      'Technical SEO', 'Performance optimisation', 'API integration',
    ],
    process: [
      ['Discovery', 'We clarify who the site is for, what they need to believe, and what action matters.'],
      ['Structure', 'We plan pages and content hierarchy before any visual design.'],
      ['Design', 'We design a restrained, brand-consistent interface with strong hierarchy.'],
      ['Development', 'We build it properly — responsive, accessible, fast, with working forms.'],
      ['Launch & improve', 'We verify every route and form, then refine based on real behaviour.'],
    ],
    faqs: [
      ['Can you rebuild our existing site without losing our identity?', 'Yes. We preserve your brand colours, logo and typography, and improve the structure, content and performance around them.'],
      ['Will the site connect to our lead follow-up?', 'That is the point. Forms can feed your CRM and trigger the same instant-response and follow-up workflows we build in AI Automation.'],
      ['Do you write the content?', 'We structure and draft around your real services. We will not invent clients, results or claims — if information is missing, we flag it rather than fabricate it.'],
    ],
  },
  {
    slug: 'meta-ads',
    num: '03',
    name: 'Instagram & Facebook Ads',
    short: 'Ads that bring in leads, plus automatic follow-ups so no lead goes cold.',
    problem:
      'Most Meta ad spend does not fail at the click — it fails after it. A lead submits a form, nobody replies for hours, there is no follow-up, and the campaign gets blamed for a process problem.',
    approach:
      'We treat the ad, the landing experience and the follow-up as one system. Campaigns are built to attract the right enquiry, and the moment a lead arrives, an automatic response and follow-up sequence starts — so speed does not depend on who is watching the inbox.',
    deliverables: [
      'Campaign structure for Instagram and Facebook lead generation',
      'Ad-to-landing-page message match, so clicks land on a clear offer',
      'Instant lead response the moment a form is submitted',
      'Follow-up sequences for leads who do not book straight away',
      'Lead routing into your CRM with source tracking',
      'Reporting on leads and bookings, not just clicks and impressions',
    ],
    capabilities: [
      'Meta lead campaigns', 'Instant lead response', 'Follow-up automation',
      'Landing pages', 'CRM routing', 'Conversion tracking setup',
    ],
    process: [
      ['Offer', 'We sharpen the offer and audience before spending anything on ads.'],
      ['Build', 'We build the campaign, landing page and instant-response workflow together.'],
      ['Launch', 'We launch with tracking verified end to end — form to CRM to follow-up.'],
      ['Optimise', 'We cut what does not produce enquiries and put budget behind what does.'],
      ['Scale carefully', 'We increase spend only when lead quality and follow-up capacity hold up.'],
    ],
    faqs: [
      ['How fast will leads get a reply?', 'The system is designed to reply in seconds, not hours — that speed is the core of the offer, because a fast first response is where most lead value is won or lost.'],
      ['Do you guarantee results?', 'No honest partner can guarantee ad results. What we build is the system that gives your spend the best chance: right offer, clear landing page, instant response, persistent follow-up.'],
      ['What budget do we need?', 'That depends on your market and offer, and it is something we discuss openly before launch rather than prescribing a number that suits us.'],
    ],
  },
];

export const APPROACH = [
  ['Discovery', 'We understand your business, your customers and where enquiries currently stall.'],
  ['Strategy', 'We decide what to build, in what order, and what success should look like.'],
  ['Design', 'We design the experience — pages, agent conversations, follow-up flows.'],
  ['Development', 'We build and integrate with the tools you already use.'],
  ['Deployment', 'We test end to end, then launch with tracking and handover rules in place.'],
  ['Continuous improvement', 'We review real conversations and results, and keep tightening the system.'],
];

export const USE_CASES = [
  ['Clinics & appointment businesses', 'Enquiries answered instantly, appointments booked, reminders and follow-ups handled automatically.'],
  ['Coaching & education', 'Course enquiries qualified, demo or counselling calls booked, no lead left waiting overnight.'],
  ['Agencies & consultancies', 'Inbound leads qualified against your criteria and routed to the right person with context.'],
  ['Home & local services', 'Quote requests captured from ads and search, answered fast, followed up until they book or decline.'],
  ['Real estate', 'Property enquiries qualified by budget and timeline, site visits booked, stale leads revived.'],
  ['E-commerce & D2C', 'Product questions answered, abandoned interest followed up, support load reduced.'],
];

export const WORK = [
  {
    slug: 'admitlead',
    label: 'Selected project — AI product',
    title: 'AdmitLead — AI Admissions Platform',
    summary:
      'An AI admissions platform for education businesses: lead intelligence, next-best-action guidance and counsellor workflows in one product experience.',
    challenge:
      'Admissions teams juggle enquiries from many channels, and follow-up quality depends on who happens to be free. The product needed to show, at a glance, which leads need attention and what to do next.',
    solution:
      'A TypeScript/React product build with a lead-intelligence profile, next-best-action engine, counsellor copilot views, omnichannel inbox and campaign tooling — designed as a premium, de-cluttered SaaS interface.',
    tech: ['TypeScript', 'React', 'Vite', 'Tailwind CSS'],
    outcomes: [
      'A complete multi-page product experience, deployed and publicly reachable.',
      'Demonstrates the product thinking behind our AI Automation service: prioritise, recommend, act.',
    ],
    cta: { label: 'View live product', href: 'https://admitlead.vercel.app', external: true },
    repo: 'https://github.com/daksh-stack/admitlead',
  },
  {
    slug: 'civicsetu',
    label: 'Selected project — Platform',
    title: 'CivicSetu — Civic Engagement Platform',
    summary:
      'A civic engagement platform connecting citizens with local authorities: residents report real-world issues with photos, location and descriptions.',
    challenge:
      'Local issues go unreported or get lost between channels, and authorities receive reports with too little context to act on.',
    solution:
      'A Python platform where reports carry photo and location evidence, admins verify them before forwarding to the responsible authority, and contributors earn reward points for verified reports.',
    tech: ['Python', 'Web platform', 'Photo + location reporting', 'Admin verification'],
    outcomes: [
      'Structured intake with evidence, instead of unstructured complaints.',
      'A verification step that keeps report quality high before anything is forwarded.',
    ],
    cta: { label: 'View on GitHub', href: 'https://github.com/daksh-stack/CivicSetu', external: true },
    repo: 'https://github.com/daksh-stack/CivicSetu',
  },
  {
    slug: 'techsquarers',
    label: 'Selected project — Company website',
    title: 'TechSquarers — Company Website',
    summary:
      'The website for TechSquarers (techsquarers.com), an education company our founder co-founded — programs, course detail pages, testimonials and enquiry paths.',
    challenge:
      'A growing education brand needed a credible, fast website that explains programs clearly and turns visitors into enquiries.',
    solution:
      'A Django-powered site with admin-edited courses, testimonials and FAQs, program listing and detail pages, and a design system built for clarity and conversion.',
    tech: ['Django', 'Python', 'Tailwind CSS', 'Alpine.js / htmx'],
    outcomes: [
      'Content the team can update themselves through the admin, no developer needed.',
      'Program pages structured around the questions prospective customers actually ask.',
    ],
    cta: { label: 'Visit techsquarers.com', href: 'https://techsquarers.com', external: true },
    repo: 'https://github.com/daksh-stack/Tech-Squarers',
  },
  {
    slug: 'code-trackr',
    label: 'Selected project — Browser extension',
    title: 'Code-Trackr — Progress Tracking Extension',
    summary:
      'A Chrome extension that helps programmers keep track of their progress while solving questions on platforms like LeetCode, GeeksforGeeks and Codeforces.',
    challenge:
      'Practice is scattered across platforms, so progress is hard to see and easy to lose motivation over.',
    solution:
      'A JavaScript browser extension that tracks solving activity across coding platforms and surfaces progress in one place.',
    tech: ['JavaScript', 'Chrome extension'],
    outcomes: [
      'One view of progress across multiple platforms.',
      'A small, focused tool that does one job well.',
    ],
    cta: { label: 'View on GitHub', href: 'https://github.com/daksh-stack/Code-Trackr', external: true },
    repo: 'https://github.com/daksh-stack/Code-Trackr',
  },
  {
    slug: 'astro-hive',
    label: 'Selected project — AI system',
    title: 'AstroHive — AI Assistant for Space Missions',
    summary:
      'A smart AI assistant system for space missions, using OPEA-compliant microservices so rovers, satellites and Earth stations can work together.',
    challenge:
      'Mission components need to answer questions, summarise and raise alerts — including when connectivity is limited or offline.',
    solution:
      'Each part runs its own AI service for questions, summaries and alerts, with mission data and actions presented in a simple interface using real or simulated data.',
    tech: ['AI microservices', 'OPEA-compliant design', 'Offline-capable agents'],
    outcomes: [
      'Distributed AI services that keep working without a constant connection.',
      'The same agent-architecture thinking we apply to business automation.',
    ],
    cta: { label: 'View on GitHub', href: 'https://github.com/daksh-stack/astro-hive', external: true },
    repo: 'https://github.com/daksh-stack/astro-hive',
  },
  {
    slug: 'lead-response-system',
    label: 'System pattern — AI Automation',
    title: 'Instant Lead-Response System',
    summary:
      'The pattern behind our AI Automation service: every enquiry from ads, website or chat gets a reply in seconds, is qualified, and is booked or followed up automatically.',
    challenge:
      'Businesses lose enquiries in the gap between “lead submitted” and “someone replied”. Manual follow-up depends on memory and availability, so good leads go cold.',
    solution:
      'An agent connected to your lead sources asks the qualification questions you would ask, offers booking times from your real calendar, writes everything to your CRM, and runs follow-up sequences for leads that go quiet — with human handover rules you control.',
    tech: ['AI agents', 'Workflow automation', 'CRM integration', 'Calendar booking'],
    outcomes: [
      'Designed outcome: first response in seconds, around the clock, without adding headcount.',
      'Every conversation logged, so nothing depends on one person’s inbox or memory.',
    ],
    cta: { label: 'Discuss this system', href: '/contact?service=ai-automation' },
  },
  {
    slug: 'conversion-website-system',
    label: 'System pattern — Websites & Apps',
    title: 'Conversion-First Website System',
    summary:
      'The pattern behind our Websites & Apps service: clear positioning, fast pages, and an enquiry path wired directly into instant follow-up.',
    challenge:
      'Traffic is wasted when a site does not explain the offer quickly or makes enquiring feel like work. Campaigns then look ineffective for reasons that have nothing to do with the ads.',
    solution:
      'Service pages structured around problem, approach and next step; short enquiry forms; technical SEO and performance foundations; and form submissions routed into CRM plus instant-response automation.',
    tech: ['React', 'Technical SEO', 'Performance', 'Form-to-CRM wiring'],
    outcomes: [
      'Designed outcome: visitors understand the offer faster and enquire with less friction.',
      'Enquiries arrive structured and tracked, ready for immediate follow-up.',
    ],
    cta: { label: 'Discuss this system', href: '/contact?service=websites-apps' },
  },
  {
    slug: 'meta-lead-engine',
    label: 'System pattern — Meta Ads',
    title: 'Meta Lead Engine',
    summary:
      'The pattern behind our Instagram & Facebook Ads service: campaigns, landing page and follow-up built as one system, so ad spend turns into booked conversations.',
    challenge:
      'Lead ads generate form fills that nobody answers quickly. Without instant response and follow-up, cost per lead looks fine while cost per booked customer quietly explodes.',
    solution:
      'Campaign and landing page built around one clear offer, instant response on every lead, follow-up sequences for non-responders, and reporting that follows the lead through to booking.',
    tech: ['Meta Ads', 'Landing pages', 'Instant response', 'Follow-up sequences'],
    outcomes: [
      'Designed outcome: no lead waits hours for a first reply, and no lead is followed up only once.',
      'Budget decisions based on booked conversations, not vanity metrics.',
    ],
    cta: { label: 'Discuss this system', href: '/contact?service=meta-ads' },
  },
];

export const HOME_FAQS = [
  ['What exactly does Zelo build?', 'Three connected things: AI agents and automation that reply to and follow up leads, websites and apps that turn visitors into enquiries, and Instagram/Facebook ad systems where the follow-up is automatic. Most clients need the system, not just one piece.'],
  ['How does the free 30-minute call work?', 'We look at how your business handles enquiries today, show you where leads are likely leaking, and outline what we would build. If we are not the right fit, we will say so.'],
  ['Do we have to replace our current tools?', 'No. We build around how your business already works and connect your existing calendar, CRM and channels rather than forcing a migration.'],
  ['What happens when an AI agent cannot answer?', 'It hands over to your team with the full conversation. Handover rules are agreed with you during design, so sensitive topics never get improvised answers.'],
  ['How long does a typical build take?', 'It depends on scope — a focused lead-response system is much smaller than a full website plus ads engine. We give you a clear scope and timeline after the discovery call, before you commit.'],
  ['Can you work with our existing website?', 'Yes. We can preserve your brand and improve structure, speed and enquiry flow, or rebuild where that genuinely serves you better.'],
];

const article = (slug, title, category, excerpt, date, sections) => ({
  slug, title, category, excerpt, date, sections,
});

export const ARTICLES = [
  article(
    'speed-to-lead',
    'Speed to lead: the reply your competitors are not sending',
    'AI Automation',
    'Most businesses do not have a lead problem. They have a reply problem. Here is why the first few minutes decide who wins the customer.',
    '2026-12-18',
    [
      ['The quiet leak in every funnel', [
        'Ask a business owner where customers come from and they will talk about ads, referrals and search. Ask what happens in the first hour after an enquiry arrives and the answer is usually vaguer: someone checks the inbox, someone calls back when they are free, a spreadsheet gets updated eventually.',
        'That gap is where revenue leaks. A person who just submitted a form or clicked a WhatsApp button is, at that moment, actively comparing options. Every hour of silence is an invitation to talk to the next business on the list.',
      ]],
      ['Why manual follow-up breaks', [
        'Manual follow-up fails for structural reasons, not effort. Enquiries arrive outside working hours. They arrive while your team is with other customers. They arrive in three different apps. And follow-up — the second, third and fourth touch that actually books meetings — depends on memory, which is the least reliable system in any business.',
        'Hiring more people to watch inboxes is an expensive answer to a systems problem. The work is repetitive, time-sensitive and rules-based, which is exactly the shape of work automation handles well.',
      ]],
      ['What an instant-response system does', [
        'A well-built lead-response agent replies in seconds, in your tone, on the channel the lead used. It asks the qualification questions you would ask, offers real booking times, and writes everything to your CRM. If the lead goes quiet, follow-up sequences continue politely until they book or opt out.',
        'Crucially, it knows its limits. Pricing negotiations, complaints and anything sensitive route to a human with the full conversation attached. The goal is not to remove your team from sales; it is to make sure your team only spends time on conversations that need them.',
      ]],
      ['Where to start', [
        'Map one journey: pick your highest-value enquiry source and trace what happens from submission to booked call. Count the hours, the handoffs and the places a lead can be forgotten. That map is usually all the business case you need — and it is exactly what we walk through on a discovery call.',
      ]],
    ],
  ),
  article(
    'meta-ads-follow-up',
    'Your Meta ads are not broken. Your follow-up is.',
    'Meta Ads',
    'Cost per lead looks fine while cost per customer explodes. The difference is almost always what happens after the form is submitted.',
    '2026-12-18',
    [
      ['The metric that misleads', [
        'Meta lead campaigns are usually judged on cost per lead. It is a comforting number: cheap leads feel like progress. But a lead is not revenue. Between the form fill and the booked call sits a process — reply, qualify, follow up, book — and that process is where most campaigns quietly die.',
        'If replies take hours and follow-up happens once, even a well-targeted campaign will look like it “does not work”. The targeting gets blamed, the budget gets cut, and the real problem survives.',
      ]],
      ['Treat the ad as the start of a system', [
        'A lead engine has four parts that must be designed together: the offer in the ad, the landing experience that continues the same promise, the instant response when a lead arrives, and the follow-up sequence for everyone who does not book immediately.',
        'Message match matters. If the ad promises a free consultation and the landing page talks about company history, trust drops and so does conversion. One offer, stated clearly, carried through every step.',
      ]],
      ['Follow-up is where bookings hide', [
        'Many leads are interested but busy. They submit a form between meetings and forget. A polite, persistent follow-up sequence — a few touches over days, each making it easier to book — recovers a meaningful share of those people without any additional ad spend.',
        'This is also where automation earns its keep: follow-up is repetitive and timing-sensitive, and humans reliably deprioritise it when the day gets busy.',
      ]],
      ['Judge campaigns on bookings', [
        'Track the lead through to the booked conversation and judge the campaign there. When reporting follows the whole journey, budget decisions get honest: you fund what produces customers, not what produces cheap form fills.',
      ]],
    ],
  ),
  article(
    'website-conversion-basics',
    'A website that converts is mostly a website that is clear',
    'Websites & Apps',
    'Before redesigns and animations, fix the basics: what you offer, who it is for, and what happens next — above the fold, on a phone.',
    '2026-12-18',
    [
      ['Clarity beats cleverness', [
        'Visitors give a homepage a few seconds to answer three questions: what is this, is it for me, and what do I do next? Clever headlines that dodge those questions cost enquiries. The strongest hero sections we see are almost boringly clear — a specific promise, a short supporting line, and one obvious action.',
        'This is not an argument against design. It is an argument for hierarchy: design exists to make the important things unmissable.',
      ]],
      ['The mobile reality', [
        'Most ad and social traffic lands on a phone. If your enquiry path requires pinching, scrolling past walls of text, or filling a twelve-field form, you are filtering out exactly the people your campaigns paid to reach.',
        'Test your own site the way a customer experiences it: on a mid-range phone, on mobile data, starting from the ad. Time how long it takes to understand the offer and start an enquiry.',
      ]],
      ['Service pages do the selling', [
        'A list of service names does not sell. Each service deserves a page that names the problem, explains your approach, lists what is actually delivered, answers the obvious objections, and ends with a clear next step.',
        'That structure also helps search engines understand what you do — good conversion structure and good SEO are largely the same discipline.',
      ]],
      ['Connect the form to something', [
        'A form that emails an inbox nobody watches is a leak with extra steps. Submissions should land in your CRM, trigger an instant acknowledgement, and start follow-up automatically. The website is the front door of a system, not a brochure.',
      ]],
    ],
  ),
  article(
    'automation-roi',
    'Where automation actually pays: a practical way to decide',
    'AI Automation',
    'Not everything should be automated. A simple test for finding the workflows where AI agents and automation genuinely return money.',
    '2026-12-18',
    [
      ['Start with frequency and delay', [
        'Automation pays where three things coincide: the task happens often, it is time-sensitive, and it follows rules you can describe. Lead response is the classic example — frequent, urgent, and structured. So are appointment reminders, quote follow-ups and re-engaging old enquiries.',
        'Rare, judgement-heavy work is the opposite case. Automating it saves little and risks a lot. A good automation partner will tell you what not to automate.',
      ]],
      ['Count the cost of the gap', [
        'The return is rarely “hours saved” in the abstract. It is enquiries answered that would have gone cold, follow-ups sent that would have been forgotten, bookings made outside working hours. Put rough numbers on your own funnel: enquiries per month, current reply time, how many never hear back. The gap usually prices itself.',
      ]],
      ['Design the handover first', [
        'Every automated conversation needs an exit to a human, designed before launch: which topics, which signals, which customers go straight to your team. Systems that improvise beyond their brief destroy trust faster than slow replies do.',
        'Logging matters too. You should be able to read what the agent said and did, and tighten it over time. Automation you cannot inspect is automation you cannot improve.',
      ]],
      ['Build in the right order', [
        'Start with the highest-value leak, prove it, then extend. A focused lead-response system that works beats a grand transformation that stalls. Momentum and evidence make the next step an easy decision.',
      ]],
    ],
  ),
  article(
    'ai-agent-vs-chatbot',
    'AI agent vs chatbot: what the difference means for your business',
    'AI Automation',
    'A chatbot answers questions. An agent completes tasks — qualifying, booking, updating your CRM. Knowing which you need saves money.',
    '2026-12-18',
    [
      ['The chatbot era', [
        'Classic website chatbots were decision trees with a chat skin: pick a topic, read a canned answer, maybe get a phone number. They deflected questions, frustrated customers, and rarely moved revenue. If that is your mental model, scepticism is justified.',
      ]],
      ['What makes an agent different', [
        'An AI agent is given a job and the tools to do it: your services and pricing rules, your calendar, your CRM, your follow-up sequences. Within guardrails you set, it can hold a natural conversation, ask qualifying questions in context, book a real appointment, and record everything where your team works.',
        'The shift is from answering to acting. The value is not the conversation itself; it is the booked call, the updated record, the follow-up that actually got sent.',
      ]],
      ['Guardrails are the product', [
        'The difference between a good agent and a liability is constraints: what it may promise, what it must never say, when it hands over, and how every action is logged. Those rules come from your business, designed with you — they are not a prompt you copy from the internet.',
      ]],
      ['Choosing what you need', [
        'If visitors mainly need opening hours and directions, a simple FAQ may be enough. If enquiries are valuable and speed decides who wins them, an agent connected to booking and follow-up is where the return is. We will tell you honestly which situation you are in.',
      ]],
    ],
  ),
];

export const readingTime = (articleItem) => {
  const words = articleItem.sections
    .flatMap(([, paras]) => paras)
    .join(' ')
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
};

/* Case studies + stats as published on Daksh's reference site
   (zelo-ai-snowy.vercel.app) — reused at his direction. */
export const CASE_STUDIES = [
  {
    industry: 'Real Estate Brokerage',
    title: 'PropTech AI Assistant',
    bottleneck: 'Manual lead qualification was taking 6+ hours daily. 70% of inbound buyers went cold before first contact.',
    solution: 'Built a custom AI voice agent + WhatsApp bot that qualifies leads in under 5 seconds, books viewings automatically, and syncs directly with their CRM.',
    metrics: [['+340%', 'Qualified Leads'], ['4.2s', 'Avg Response Time'], ['6 hrs/day', 'Human Time Saved'], ['92%', 'Qualification Rate']],
    tech: ['OpenAI', 'Twilio Voice', 'Next.js', 'Supabase'],
  },
  {
    industry: 'Fitness & Health Coaching',
    title: 'FitScale SaaS Platform',
    bottleneck: 'Coaching business stuck on manual spreadsheets and DMs. Inability to scale past 50 clients without administrative burnout.',
    solution: 'Developed a full-stack web and mobile application with automated workout plans, Stripe recurring billing, and client progress dashboard.',
    metrics: [['2.1×', 'Monthly Revenue'], ['200+', 'Active Subscribers'], ['0', 'Manual Scheduling'], ['4.8★', 'App Store Rating']],
    tech: ['React Native', 'Node.js', 'Stripe', 'PostgreSQL'],
  },
  {
    industry: 'E-Commerce & D2C',
    title: 'LeadFlow Meta Engine',
    bottleneck: 'Spending $5,000/month on Meta ads with $18 CPL and zero instant follow-up sequences. Over 65% abandoned checkout.',
    solution: 'Restructured full-funnel ad creatives, implemented high-intent quiz funnels, and connected automated WhatsApp + SMS conversion flows.',
    metrics: [['$4.20', 'Optimized CPL'], ['3.8×', 'Blended ROAS'], ['150+', 'Qualified Leads/Mo'], ['62%', 'Message Reply Rate']],
    tech: ['Meta Graph API', 'Make.com', 'WhatsApp Business', 'Klaviyo'],
  },
];

export const STATS = [
  ['50+', 'Platforms Delivered'],
  ['3.4×', 'Average Meta ROAS'],
  ['40+', 'Hours Saved Weekly'],
  ['98%', 'Client Satisfaction'],
];

export const CONTACT_EMAIL = 'partners@zeloai.com';

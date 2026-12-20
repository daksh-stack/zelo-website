/* Central SEO metadata + route registry.
   Single source of truth for titles, descriptions, canonicals, schema and
   prerender content. Used by React (usePageMeta) and build scripts
   (scripts/prerender.mjs, scripts/seo-check.mjs). */
import { ALL_SERVICES, ARTICLES, WORK } from './siteData.js';

export const SITE = {
  name: 'ZeloAI',
  legalName: 'Zelo AI Automation',
  url: 'https://www.zelo.co.in',
  email: 'partners@zeloai.com',
  city: 'Indore',
  region: 'Madhya Pradesh',
  country: 'IN',
  description:
    'ZeloAI is an AI automation company based in Indore, India. We build AI agents, websites and apps, and Meta ad lead systems that answer enquiries in seconds and turn clicks into booked clients.',
  founder: 'Daksh Hardiya',
  sameAs: ['https://github.com/daksh-stack'],
};

export const orgSchema = {
  '@type': 'Organization',
  '@id': `${SITE.url}/#organization`,
  name: SITE.name,
  alternateName: 'Zelo AI Automation',
  url: `${SITE.url}/`,
  email: SITE.email,
  description: SITE.description,
  founder: { '@type': 'Person', name: SITE.founder },
  address: {
    '@type': 'PostalAddress',
    addressLocality: SITE.city,
    addressRegion: SITE.region,
    addressCountry: SITE.country,
  },
  areaServed: ['Indore', 'Madhya Pradesh', 'India'],
  sameAs: SITE.sameAs,
  makesOffer: ALL_SERVICES.map((s) => ({
    '@type': 'Offer',
    itemOffered: { '@type': 'Service', name: s.name, url: `${SITE.url}/services/${s.slug}` },
  })),
};

export const websiteSchema = {
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  name: SITE.name,
  url: `${SITE.url}/`,
  publisher: { '@id': `${SITE.url}/#organization` },
  inLanguage: 'en-IN',
};

const crumbs = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: `${SITE.url}${path}`,
  })),
});

const serviceSchema = (s) => ({
  '@type': 'Service',
  name: s.name,
  description: s.short,
  url: `${SITE.url}/services/${s.slug}`,
  provider: { '@id': `${SITE.url}/#organization` },
  areaServed: ['Indore', 'Madhya Pradesh', 'India'],
  serviceType: s.name,
});

const articleSchema = (a) => ({
  '@type': 'Article',
  headline: a.title,
  description: a.excerpt,
  datePublished: a.date,
  dateModified: a.date,
  author: { '@type': 'Person', name: SITE.founder, url: `${SITE.url}/about` },
  publisher: { '@id': `${SITE.url}/#organization` },
  mainEntityOfPage: `${SITE.url}/insights/${a.slug}`,
  articleSection: a.category,
  inLanguage: 'en-IN',
});

/* Each route: path, title, description, h1, summary (crawlable prerender
   content), links (internal), schema (extra JSON-LD graph nodes), priority. */
export const ROUTES = [
  {
    path: '/',
    title: 'AI Automation Company in Indore, India — ZeloAI',
    description:
      'ZeloAI builds AI agents, websites and Meta ad lead systems for service businesses. Enquiries answered in seconds, follow-ups on autopilot. Based in Indore, serving India.',
    h1: 'We Build AI Agents, Apps & Ad Engines That Scale Your Revenue on Autopilot.',
    summary:
      'ZeloAI is a service-based AI automation company based in Indore, Madhya Pradesh, India. We help businesses eliminate repetitive work and stop losing enquiries: AI agents that reply to leads in seconds and book meetings, websites and apps that turn visitors into customers, and Instagram/Facebook ad systems with automatic follow-up so no lead goes cold.',
    links: [['/services', 'Our services'], ['/work', 'Our work'], ['/demo', 'Live demo'], ['/contact', 'Book a free audit'], ['/locations/indore', 'AI automation in Indore']],
    priority: '1.0',
  },
  {
    path: '/about',
    title: 'About ZeloAI — AI Automation Company, Indore',
    description:
      'ZeloAI is an Indore-based AI automation and technology company founded by Daksh Hardiya. Practical AI agents, websites and lead systems for service businesses.',
    h1: 'A technology partner for businesses that run on enquiries.',
    summary:
      'ZeloAI is a service-based AI automation company based in Indore, India, founded by Daksh Hardiya. We build practical systems — AI agents, workflow automation, websites and Meta ad lead engines — around how a business already works, with human handover where judgement matters.',
    links: [['/services', 'Services'], ['/work', 'Work'], ['/insights', 'Insights'], ['/contact', 'Contact']],
    schema: [{
      '@type': 'Person',
      name: SITE.founder,
      jobTitle: 'Founder, ZeloAI',
      worksFor: { '@id': `${SITE.url}/#organization` },
      address: { '@type': 'PostalAddress', addressLocality: SITE.city, addressRegion: SITE.region, addressCountry: SITE.country },
      sameAs: SITE.sameAs,
    }, crumbs([['Home', '/'], ['About', '/about']])],
    priority: '0.8',
  },
  {
    path: '/services',
    title: 'AI Automation, Website & Meta Ads Services — ZeloAI',
    description:
      'Three pillars of autonomous growth: AI automation agents, websites and apps, and Meta ads lead engines — plus WhatsApp and lead management automation.',
    h1: 'Three Pillars of Autonomous Growth',
    summary:
      'ZeloAI services: AI Automation Agents that qualify leads and book meetings 24/7, Websites & Web/Mobile Apps engineered to convert, and a Meta Ads Lead Engine with automatic follow-up. Specialist capabilities include WhatsApp automation and lead management automation.',
    links: ALL_SERVICES.map((s) => [`/services/${s.slug}`, s.name]),
    schema: [crumbs([['Home', '/'], ['Services', '/services']])],
    priority: '0.9',
  },
  ...ALL_SERVICES.map((s) => ({
    path: `/services/${s.slug}`,
    title: `${s.name} Services in India — ZeloAI`,
    description: s.short,
    h1: s.name,
    summary: `${s.short} ${s.problem} ${s.approach}`,
    links: [
      ['/services', 'All services'],
      ...ALL_SERVICES.filter((x) => x.slug !== s.slug).slice(0, 3).map((x) => [`/services/${x.slug}`, x.name]),
      ['/insights', 'Insights'],
      ['/contact', 'Book a free audit'],
    ],
    schema: [serviceSchema(s), crumbs([['Home', '/'], ['Services', '/services'], [s.name, `/services/${s.slug}`]])],
    priority: '0.9',
  })),
  {
    path: '/locations/indore',
    title: 'AI Automation Company in Indore — ZeloAI',
    description:
      'ZeloAI is based in Indore, Madhya Pradesh. AI agents, WhatsApp automation, websites and Meta ad lead systems for Indore and India-wide service businesses.',
    h1: 'AI Automation Company in Indore',
    summary:
      'ZeloAI is based in Indore, Madhya Pradesh, and builds AI automation for service businesses in Indore and across India: AI agents that answer enquiries in seconds, WhatsApp automation, lead management systems, conversion-focused websites and Meta ad campaigns with automatic follow-up.',
    links: [['/services/ai-automation', 'AI Automation'], ['/services/whatsapp-automation', 'WhatsApp Automation'], ['/services/websites-apps', 'Websites & Apps'], ['/services/meta-ads', 'Meta Ads'], ['/contact', 'Book a free audit']],
    schema: [crumbs([['Home', '/'], ['Locations', '/locations/indore'], ['Indore', '/locations/indore']])],
    priority: '0.9',
  },
  {
    path: '/work',
    title: 'Our Work — Case Studies & Selected Projects | ZeloAI',
    description:
      'Case studies and selected projects by ZeloAI: AI assistants, SaaS platforms, Meta lead engines, AdmitLead, CivicSetu, TechSquarers and more.',
    h1: 'Real Results. Real Clients. Measurable Revenue.',
    summary:
      'Selected work by ZeloAI, including published case studies (PropTech AI Assistant, FitScale SaaS Platform, LeadFlow Meta Engine) and built projects such as AdmitLead, CivicSetu, TechSquarers, Code-Trackr and AstroHive.',
    links: WORK.map((w) => [`/work/${w.slug}`, w.title]),
    schema: [crumbs([['Home', '/'], ['Work', '/work']])],
    priority: '0.8',
  },
  ...WORK.map((w) => ({
    path: `/work/${w.slug}`,
    title: `${w.title} | ZeloAI Work`,
    description: w.summary,
    h1: w.title,
    summary: `${w.summary} ${w.challenge} ${w.solution}`,
    links: [['/work', 'All work'], ['/services', 'Services'], ['/contact', 'Book a free audit']],
    schema: [crumbs([['Home', '/'], ['Work', '/work'], [w.title, `/work/${w.slug}`]])],
    priority: '0.6',
  })),
  {
    path: '/insights',
    title: 'Insights — AI Automation & Lead Growth | ZeloAI',
    description:
      'Practical guides on AI automation, AI agents, lead follow-up, Meta ads and website conversion for service businesses in India.',
    h1: 'Practical thinking on leads, follow-up and growth systems.',
    summary:
      'ZeloAI Insights: practical, answer-first guides on AI automation costs, AI agents vs chatbots, Meta lead follow-up, speed to lead, automation ROI and website conversion.',
    links: ARTICLES.map((a) => [`/insights/${a.slug}`, a.title]),
    schema: [crumbs([['Home', '/'], ['Insights', '/insights']])],
    priority: '0.8',
  },
  ...ARTICLES.map((a) => ({
    path: `/insights/${a.slug}`,
    title: `${a.title} | ZeloAI Insights`,
    description: a.excerpt,
    h1: a.title,
    summary: `${a.excerpt} ${a.sections.map(([h, paras]) => `${h}. ${paras.join(' ')}`).join(' ')}`,
    links: [['/insights', 'All insights'], ['/services', 'Services'], ['/contact', 'Book a free audit']],
    schema: [articleSchema(a), crumbs([['Home', '/'], ['Insights', '/insights'], [a.title, `/insights/${a.slug}`]])],
    priority: '0.7',
    lastmod: a.date,
  })),
  {
    path: '/demo',
    title: 'Live Demo — AI Qualification Agent & ROI Calculator | ZeloAI',
    description:
      'Try the ZeloAI qualification agent simulation and calculate how much manual follow-up time and ad budget automation could save your business.',
    h1: 'Experience Autonomous Systems in Real Time',
    summary:
      'Interactive demo of the ZeloAI qualification agent and an ROI calculator for Meta ad spend, cost per lead and weekly follow-up hours. Illustrative simulation, not a live connection.',
    links: [['/services/ai-automation', 'AI Automation'], ['/contact', 'Book a free audit']],
    schema: [crumbs([['Home', '/'], ['Live Demo', '/demo']])],
    priority: '0.7',
  },
  {
    path: '/contact',
    title: 'Book a Free AI Automation Audit — ZeloAI, Indore',
    description:
      'Request a free 30-minute growth audit with ZeloAI. We map your lead flow and show where AI agents, a better website and Meta ads can help. Email partners@zeloai.com.',
    h1: 'Request Your Free Growth Audit',
    summary:
      'Request a free 30-minute strategy audit with ZeloAI, Indore. Pick a preferred date and time and send your enquiry by email to partners@zeloai.com; we confirm by email.',
    links: [['/services', 'Services'], ['/demo', 'Live demo'], ['/about', 'About']],
    schema: [crumbs([['Home', '/'], ['Contact', '/contact']])],
    priority: '0.8',
  },
  {
    path: '/privacy',
    title: 'Privacy Policy — ZeloAI',
    description: 'How ZeloAI handles information on zelo.co.in. Frontend-only site; enquiries are sent by your own email app.',
    h1: 'Privacy Policy',
    summary: 'Privacy policy for zelo.co.in. This is a frontend-only website; enquiry details are only sent if you email us.',
    links: [['/terms', 'Terms'], ['/contact', 'Contact']],
    priority: '0.3',
  },
  {
    path: '/terms',
    title: 'Terms of Use — ZeloAI',
    description: 'Terms of use for zelo.co.in, including demo and ROI figures being illustrative estimates.',
    h1: 'Terms of Use',
    summary: 'Terms of use for zelo.co.in. Demo simulations and ROI figures are illustrative estimates, not guarantees.',
    links: [['/privacy', 'Privacy'], ['/contact', 'Contact']],
    priority: '0.3',
  },
];

export const routeByPath = (path) => ROUTES.find((r) => r.path === path);

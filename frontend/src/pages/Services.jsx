import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { usePageMeta } from '../components/usePageMeta';
import { ALL_SERVICES, SUB_SERVICES } from '../data/siteData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { routeByPath } from '../data/seo';

const PILLARS = [
  {
    slug: 'ai-automation', num: '01', title: 'AI Automation Agents',
    lead: 'We build custom AI agents that handle lead qualification, appointment booking, customer support, and CRM updates — all running autonomously 24/7. From WhatsApp auto-responders to AI voice agents, your sales pipeline never sleeps.',
    checks: ['WhatsApp & SMS auto-responders', 'AI voice agents for inbound calls', 'CRM integration & automated lead scoring', '24/7 autonomous qualification in under 5s'],
    cta: 'Deploy AI Agents →',
  },
  {
    slug: 'websites-apps', num: '02', title: 'Websites & Web/Mobile Apps',
    lead: 'High-speed, conversion-engineered platforms built on modern stacks. We develop full-stack web applications, mobile apps, and landing pages that are designed to convert visitors into paying customers at scale.',
    checks: ['Next.js & React Native engineering', 'Conversion-optimized architecture', 'Full-stack portal & billing systems', 'Mobile-first responsive design'],
    cta: 'Build My Platform →',
  },
  {
    slug: 'meta-ads', num: '03', title: 'Meta Ads Lead Engine',
    lead: 'Full-funnel Facebook & Instagram ad campaigns paired with automated follow-up sequences. We handle audience research, creative strategy, campaign optimization, and connect everything to your AI agents so zero leads go cold.',
    checks: ['High-intent Facebook & Instagram creative hooks', 'Audience research & conversion pixel strategy', 'Automated WhatsApp & email sequences', 'Real-time ROI & ROAS dashboard'],
    cta: 'Launch My Ad Engine →',
  },
];

function Mock({ slug }) {
  if (slug === 'ai-automation') return (
    <div className="mock" aria-label="AI sales agent chat illustration">
      <div className="mock-head"><span className="live-dot" /> AI Sales Agent — Live</div>
      <div className="bubble agent">Hey! Thanks for reaching out. What is your monthly Meta ad spend?</div>
      <div className="bubble user">Around $5K/mo right now</div>
      <div className="bubble agent">Perfect! You qualify for our instant audit. I’ve reserved a Google Meet invite for you.</div>
    </div>
  );
  if (slug === 'websites-apps') return (
    <div className="mock" aria-label="Product dashboard illustration">
      <div className="browser-bar"><i /><i /><i /> zeloai.app/dashboard</div>
      <div className="dash-row"><span>New leads today</span><strong>48</strong></div>
      <div className="dash-row"><span>Meetings booked</span><strong>17</strong></div>
      <div className="dash-row"><span>Avg. first response</span><strong>4.2s</strong></div>
      <div style={{ marginTop: 18 }}><Link className="btn btn-primary btn-sm" to="/contact?service=websites-apps">Book Demo</Link></div>
    </div>
  );
  return (
    <div className="mock" aria-label="Campaign analytics illustration">
      <div className="mock-head" style={{ justifyContent: 'space-between' }}>
        <span>Campaign Analytics</span><span className="badge">Real-time</span>
      </div>
      <div className="analytics-grid">
        <div className="metric"><b>3.4×</b><span>ROAS</span></div>
        <div className="metric"><b>$4.20</b><span>CPL</span></div>
        <div className="metric"><b>152</b><span>Leads/Mo</span></div>
        <div className="metric"><b>62%</b><span>Reply Rate</span></div>
      </div>
    </div>
  );
}

const EXECUTION = [
  ['01', 'Discovery & Audit', 'We audit your current systems, response lag, and ad spend to map the highest-impact revenue leaks.'],
  ['02', 'Custom Blueprint', 'Architecting the exact AI agent workflows, conversion wireframes, and ad funnel targets.'],
  ['03', 'Sprint Build', 'Rapid deployment sprints. You review functional systems weekly with zero developer headaches.'],
  ['04', 'Scale & Autopilot', 'Live launch, tracking calibration, and continuous optimization for compound ROAS.'],
];

export function Services() {
  usePageMeta('Services — ZeloAI', 'AI automation agents, websites and apps, and Meta ads lead engines.', '/services');
  return (
    <>
      <section className="page-hero">
        <div className="site-wrap">
          <p className="site-eyebrow">Systems &amp; Architecture</p>
          <h1>Three Pillars of<br /><span className="accent">Autonomous Growth</span></h1>
          <p className="site-lede">Every service is engineered to remove bottlenecks, automate repetitive work, and compound your revenue with predictable unit economics.</p>
        </div>
      </section>
      <section style={{ paddingBottom: 40 }}>
        <div className="site-wrap">
          {PILLARS.map((p) => (
            <article className="pillar" key={p.slug}>
              <div>
                <p className="card-num">{p.num}</p>
                <h3>{p.title}</h3>
                <p className="lead">{p.lead}</p>
                <ul className="check-list">{p.checks.map((c) => <li key={c}>{c}</li>)}</ul>
                <div className="site-cta-row" style={{ marginTop: 28 }}>
                  <Link className="btn btn-primary" to={`/contact?service=${p.slug}`}>{p.cta}</Link>
                  <Link className="btn btn-ghost" to={`/services/${p.slug}`}>Full details →</Link>
                </div>
              </div>
              <Mock slug={p.slug} />
            </article>
          ))}
        </div>
      </section>
      <section className="site-section">
        <div className="site-wrap">
          <div className="site-head"><p className="site-eyebrow">Specialist Capabilities</p><h2>Go Deeper</h2></div>
          <div className="grid-2">
            {SUB_SERVICES.map((s) => (
              <article className="card hoverable" key={s.slug}>
                <p className="card-num">{s.num}</p><h3>{s.name}</h3><p>{s.short}</p>
                <Link className="card-link" to={`/services/${s.slug}`}>See how it works →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="site-section site-section--alt">
        <div className="site-wrap">
          <div className="site-head">
            <p className="site-eyebrow">Execution Model</p>
            <h2>How We Deliver Results</h2>
          </div>
          <div className="steps">
            {EXECUTION.map(([n, t, d]) => (
              <article className="step" key={n}><p className="card-num">{n}</p><h3>{t}</h3><p>{d}</p></article>
            ))}
          </div>
        </div>
      </section>
      <section className="site-section">
        <div className="site-wrap">
          <div className="cta-band">
            <p className="site-eyebrow">Limited Monthly Capacity</p>
            <h2>Let’s Build Your Growth Engine</h2>
            <p>Book a free strategy audit and discover how AI agents, modern platforms, and Meta ads can transform your business.</p>
            <Link className="btn btn-primary" to="/contact">Book Your Free Audit →</Link>
          </div>
        </div>
      </section>
    </>
  );
}

export function ServiceDetail() {
  const { slug } = useParams();
  const service = ALL_SERVICES.find((s) => s.slug === slug);
  const [openFaq, setOpenFaq] = useState(0);
  const route = routeByPath(`/services/${slug}`);
  usePageMeta(
    route ? route.title : 'Service — ZeloAI',
    route ? route.description : 'ZeloAI services.',
    `/services/${slug}`,
    route ? route.schema : undefined,
  );
  if (!service) return <Navigate to="/404" replace />;
  const related = ALL_SERVICES.filter((s) => s.slug !== slug).slice(0, 4);
  return (
    <>
      <section className="page-hero">
        <div className="site-wrap">
          <Breadcrumbs items={[['Home', '/'], ['Services', '/services'], [service.name, `/services/${service.slug}`]]} />
          <p className="site-eyebrow">{service.num} — Service</p>
          <h1>{service.name}</h1>
          <p className="site-lede">{service.short}</p>
          <div className="site-cta-row" style={{ marginTop: 30 }}>
            <Link className="btn btn-primary" to={`/contact?service=${service.slug}`}>Book Free Audit ↗</Link>
            <Link className="btn btn-ghost" to="/demo">Try Live Demo →</Link>
          </div>
        </div>
      </section>
      <section className="site-section site-section--line" style={{ paddingTop: 64 }}>
        <div className="site-wrap two-col">
          <div>
            <p className="site-eyebrow">The Problem</p>
            <div className="prose"><p>{service.problem}</p></div>
            <p className="site-eyebrow" style={{ marginTop: 40 }}>Our Approach</p>
            <div className="prose"><p>{service.approach}</p></div>
            <div className="chips">{service.capabilities.map((c) => <span className="chip" key={c}>{c}</span>)}</div>
          </div>
          <div>
            <Mock slug={service.slug} />
            <article className="card" style={{ marginTop: 22 }}>
              <h3>What you get</h3>
              <ul className="check-list">{service.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>
            </article>
          </div>
        </div>
      </section>
      <section className="site-section site-section--alt">
        <div className="site-wrap">
          <div className="site-head"><p className="site-eyebrow">Process</p><h2>How It Runs</h2></div>
          <div className="steps" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(190px,1fr))' }}>
            {service.process.map(([t, d], i) => (
              <article className="step" key={t}><p className="card-num">0{i + 1}</p><h3>{t}</h3><p>{d}</p></article>
            ))}
          </div>
        </div>
      </section>
      <section className="site-section">
        <div className="site-wrap two-col">
          <div>
            <div className="site-head" style={{ marginBottom: 24 }}><p className="site-eyebrow">FAQ</p><h2>Common Questions</h2></div>
            {service.faqs.map(([q, a], i) => (
              <div className="faq" key={q}>
                <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i}>{q}<span>{openFaq === i ? '−' : '+'}</span></button>
                {openFaq === i && <p className="faq-body">{a}</p>}
              </div>
            ))}
          </div>
          <div>
            <div className="site-head" style={{ marginBottom: 24 }}><p className="site-eyebrow">Related</p><h2>Pairs Well With</h2></div>
            <div style={{ display: 'grid', gap: 16 }}>
              {related.map((s) => (
                <article className="card hoverable" key={s.slug}>
                  <p className="card-num">{s.num}</p><h3>{s.name}</h3><p>{s.short}</p>
                  <Link className="card-link" to={`/services/${s.slug}`}>See how it works →</Link>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

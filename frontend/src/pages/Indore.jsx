import { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../components/usePageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CtaBand } from '../components/SiteLayout';
import { routeByPath } from '../data/seo';

const FAQS = [
  ['Where is ZeloAI based?', 'ZeloAI is based in Indore, Madhya Pradesh. We work with service businesses in Indore and across India; most delivery is remote, with the same systems and support either way.'],
  ['Which Indore businesses benefit most from AI automation?', 'Businesses that run on enquiries: clinics, coaching and education providers, real estate, home services, agencies and consultancies. If leads arrive on WhatsApp, Instagram or your website and replies depend on who is free, automation pays back fastest.'],
  ['Can you automate our WhatsApp enquiries?', 'Yes. We build WhatsApp auto-response, qualification, booking and follow-up flows around your real sales process, with human handover for sensitive conversations.'],
  ['Do you also build websites and run Meta ads?', 'Yes — websites and apps engineered to convert, and Instagram/Facebook lead campaigns where instant follow-up is built in, so ad spend turns into booked conversations.'],
  ['How do we start?', 'Book a free 30-minute audit. We map how enquiries move through your business today and show you exactly what we would build, before you commit to anything.'],
];

export function Indore() {
  const route = routeByPath('/locations/indore');
  usePageMeta(route.title, route.description, route.path, route.schema);
  const [openFaq, setOpenFaq] = useState(0);
  return (
    <>
      <section className="page-hero">
        <div className="site-wrap">
          <Breadcrumbs items={[['Home', '/'], ['Locations', '/locations/indore'], ['Indore', '/locations/indore']]} />
          <p className="site-eyebrow">Indore, Madhya Pradesh</p>
          <h1>AI Automation Company in <span className="accent">Indore</span></h1>
          <p className="site-lede">
            ZeloAI is based in Indore and builds AI agents, WhatsApp automation, websites and Meta ad
            lead systems for service businesses here and across India. Enquiries answered in seconds,
            follow-ups that never depend on memory.
          </p>
          <div className="site-cta-row" style={{ marginTop: 30 }}>
            <Link className="btn btn-primary" to="/contact">Book Free Audit ↗</Link>
            <Link className="btn btn-ghost" to="/demo">Try Live Demo →</Link>
          </div>
        </div>
      </section>

      <section className="site-section site-section--line" style={{ paddingTop: 64 }}>
        <div className="site-wrap two-col">
          <div>
            <p className="site-eyebrow">Why it matters here</p>
            <h2 style={{ marginBottom: 18 }}>Indore businesses win on response speed.</h2>
            <div className="prose">
              <p>
                In Indore&apos;s competitive service market — clinics, coaching institutes, real estate,
                home services — the customer messages three businesses and buys from the one that replies
                first and follows up properly. Most enquiries now arrive on WhatsApp and Instagram, often
                after hours, and manual follow-up cannot keep up.
              </p>
              <p>
                We build the system that can: instant response on every channel, qualification in your
                tone, booking into your real calendar, and structured follow-up until the lead books or
                opts out — with your team stepping in where judgement matters.
              </p>
            </div>
          </div>
          <div style={{ display: 'grid', gap: 16 }}>
            {[
              ['/services/ai-automation', 'AI Automation', 'Agents that reply, qualify, book and follow up 24/7.'],
              ['/services/whatsapp-automation', 'WhatsApp Automation', 'Auto-responders and booking flows for WhatsApp enquiries.'],
              ['/services/lead-management-automation', 'Lead Management Automation', 'One pipeline for ads, website and chat leads.'],
              ['/services/websites-apps', 'Websites & Apps', 'Fast, clear websites that turn visitors into enquiries.'],
              ['/services/meta-ads', 'Instagram & Facebook Ads', 'Lead campaigns with automatic follow-up built in.'],
            ].map(([href, title, text]) => (
              <article className="card hoverable" key={href}>
                <h3>{title}</h3><p>{text}</p>
                <Link className="card-link" to={href}>See how it works →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section site-section--alt">
        <div className="site-wrap">
          <div className="site-head"><p className="site-eyebrow">How we work</p><h2>Local partner, India-wide delivery</h2></div>
          <div className="steps">
            {[
              ['01', 'Free audit', 'We map your lead flow and find where enquiries stall or disappear.'],
              ['02', 'Blueprint', 'You see exactly what we would build, in what order, before committing.'],
              ['03', 'Build & connect', 'Agents, website and ads wired into your calendar, CRM and channels.'],
              ['04', 'Improve', 'We review real conversations and results, and keep tightening the system.'],
            ].map(([n, t, d]) => (
              <article className="step" key={n}><p className="card-num">{n}</p><h3>{t}</h3><p>{d}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section">
        <div className="site-wrap" style={{ maxWidth: 860 }}>
          <div className="site-head" style={{ marginBottom: 24 }}><p className="site-eyebrow">FAQ</p><h2>Common Questions</h2></div>
          {FAQS.map(([q, a], i) => (
            <div className="faq" key={q}>
              <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i}>{q}<span>{openFaq === i ? '−' : '+'}</span></button>
              {openFaq === i && <p className="faq-body">{a}</p>}
            </div>
          ))}
          <div style={{ marginTop: 56 }}><CtaBand /></div>
        </div>
      </section>
    </>
  );
}

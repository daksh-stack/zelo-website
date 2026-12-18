import { Link } from 'react-router-dom';
import {
  ArrowRight, Bot, CalendarCheck, Check, Globe, Megaphone, MessageSquare,
  RefreshCw, X, Zap,
} from 'lucide-react';
import { CtaBand, FaqList, Reveal } from '../components/SiteLayout';
import { usePageMeta } from '../components/usePageMeta';
import { APPROACH, HOME_FAQS, SERVICES, USE_CASES, WORK } from '../data/siteData';

const SERVICE_ICONS = { 'ai-automation': Bot, 'websites-apps': Globe, 'meta-ads': Megaphone };

export function Home() {
  usePageMeta(
    'ZeloAI — AI Agents, Apps & Ad Engines',
    'Custom AI agents, web apps, and Meta ad funnels that turn clicks into booked clients. Leads answered in seconds, follow-ups on autopilot.',
    '/',
  );
  return (
    <>
      <section className="site-hero">
        <div className="site-wrap site-hero-grid">
          <div>
            <p className="site-eyebrow">AI Agents • Web &amp; Apps • Meta Lead Systems</p>
            <h1>We build AI agents, apps &amp; ad engines that scale your revenue on autopilot.</h1>
            <p className="site-lede">
              Custom AI agents, web apps, and Meta ad funnels that turn clicks into booked
              clients — with replies in seconds and follow-ups that never depend on memory.
            </p>
            <div className="site-cta-row">
              <Link className="btn btn-primary" to="/contact">Book a free 30-minute call <ArrowRight size={17} /></Link>
              <Link className="btn btn-ghost" to="/services">See what we build</Link>
            </div>
            <p className="site-hero-note">No obligation. We map where your leads leak and show you what we would build.</p>
          </div>
          <Reveal delay={0.1}>
            <div className="flow-panel" aria-label="Illustration of a Zelo lead-response system">
              <div className="flow-panel-head">
                <strong>AI Agent Hub</strong>
                <span className="flow-badge">Autonomous core</span>
              </div>
              {[
                [Megaphone, 'Instagram ad lead arrives', 'New enquiry captured with source tracking'],
                [Zap, 'Replied in seconds', 'Qualified with your questions, in your tone'],
                [CalendarCheck, 'Meeting booked', 'Real calendar availability, confirmed instantly'],
                [RefreshCw, 'Follow-ups running', 'Quiet leads chased politely until they book'],
              ].map(([Icon, title, sub]) => (
                <div className="flow-step" key={title}>
                  <span className="flow-icon"><Icon size={18} /></span>
                  <div><b>{title}</b><span>{sub}</span></div>
                </div>
              ))}
              <div className="flow-foot">
                <span className="flow-chip"><Check size={14} /> Meeting booked</span>
                <span className="flow-chip"><Check size={14} /> CRM updated</span>
                <span className="flow-chip"><Check size={14} /> Team notified</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="site-section site-section--line">
        <div className="site-wrap two-col">
          <Reveal>
            <p className="site-eyebrow">Who we are</p>
            <h2>Your business, running without the busywork.</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="prose">
              <p>
                Zelo builds custom automation around how your business already works. Not generic
                tools you have to bend your process to fit — systems designed around your
                services, your customers and the way you actually sell.
              </p>
              <p>
                The pattern is simple: enquiries answered instantly, follow-ups that run on their
                own, and your team freed for the conversations that need a human. Whether the
                front door is an ad, a website or a chat window, the system behind it is one
                connected engine.
              </p>
              <Link className="card-link" to="/about">More about Zelo <ArrowRight size={16} /></Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="site-section site-section--line">
        <div className="site-wrap">
          <div className="site-head">
            <p className="site-eyebrow">What we do</p>
            <h2>Three ways we grow your business</h2>
            <p>We build custom systems that bring in customers and book them for you.</p>
          </div>
          <div className="grid-3">
            {SERVICES.map((s, i) => {
              const Icon = SERVICE_ICONS[s.slug];
              return (
                <Reveal key={s.slug} delay={i * 0.07}>
                  <Link className="card" to={`/services/${s.slug}`} style={{ height: '100%' }}>
                    <div className="card-num">{s.num}</div>
                    <span className="flow-icon" style={{ marginBottom: 16 }}><Icon size={19} /></span>
                    <h3>{s.name}</h3>
                    <p>{s.short}</p>
                    <span className="card-link">See how it works <ArrowRight size={16} /></span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="site-section site-section--line">
        <div className="site-wrap">
          <div className="site-head">
            <p className="site-eyebrow">Why Zelo</p>
            <h2>Manual follow-up vs. a system built around you</h2>
          </div>
          <div className="compare">
            <Reveal>
              <div className="compare-card">
                <h3>Doing it manually</h3>
                <ul>
                  {['Replies take hours or days', 'Leads get lost between apps and spreadsheets', 'Your team repeats the same tasks every day', 'Generic tools that don’t fit how you work'].map((t) => (
                    <li key={t}><X size={17} color="var(--danger)" /> {t}</li>
                  ))}
                </ul>
                <p className="big">Hours <span>to reply to a lead</span></p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="compare-card compare-card--good">
                <h3>Built around your business</h3>
                <ul>
                  {['Custom workflows designed for your process', 'Leads get a reply in seconds', 'Follow-ups and bookings run on their own', 'Your tools connected, your team free for real work'].map((t) => (
                    <li key={t}><Check size={17} color="var(--success)" /> {t}</li>
                  ))}
                </ul>
                <p className="big">Seconds <span>to reply to a lead</span></p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="site-section site-section--line">
        <div className="site-wrap">
          <div className="site-head">
            <p className="site-eyebrow">Our approach</p>
            <h2>From first call to a system that keeps improving</h2>
          </div>
          <div className="steps">
            {APPROACH.map(([title, text], i) => (
              <div className="step" key={title}>
                <div className="card-num">{String(i + 1).padStart(2, '0')}</div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section site-section--line">
        <div className="site-wrap">
          <div className="site-head">
            <p className="site-eyebrow">Where it applies</p>
            <h2>Built for businesses where speed wins the customer</h2>
            <p>Applications we design for — if enquiries, bookings or follow-ups drive your revenue, the system fits.</p>
          </div>
          <div className="grid-3">
            {USE_CASES.map(([title, text]) => (
              <div className="card" key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section site-section--line">
        <div className="site-wrap">
          <div className="site-head">
            <p className="site-eyebrow">Selected work</p>
            <h2>Selected projects, real systems</h2>
            <p>Products and platforms our founder has built — plus the system patterns behind each service. No invented clients or results.</p>
          </div>
          <div className="grid-3">
            {WORK.slice(0, 3).map((w) => (
              <Link className="card" key={w.slug} to={`/work/${w.slug}`}>
                <p className="meta-line"><span className="cat">{w.label}</span></p>
                <h3 style={{ marginTop: 12 }}>{w.title}</h3>
                <p>{w.summary}</p>
                <span className="card-link">View details <ArrowRight size={16} /></span>
              </Link>
            ))}
          </div>
          <p style={{ marginTop: 24 }}>
            <Link className="card-link" to="/work">See all work <ArrowRight size={16} /></Link>
          </p>
        </div>
      </section>

      <section className="site-section site-section--line">
        <div className="site-wrap two-col">
          <div>
            <p className="site-eyebrow">Capabilities</p>
            <h2>Engineering underneath, business outcomes on top</h2>
            <p className="site-lede" style={{ marginTop: 16 }}>
              Modern, maintainable technology — chosen for reliability, not novelty.
            </p>
          </div>
          <div className="tag-row" style={{ marginTop: 0 }}>
            {['AI agents', 'Workflow automation', 'React web apps', 'FastAPI services', 'PostgreSQL', 'Meta Ads', 'CRM integration', 'Calendar booking', 'Technical SEO', 'Conversion tracking', 'WhatsApp flows', 'API integration'].map((t) => (
              <span className="tag" key={t} style={{ padding: '9px 16px', fontSize: '.9rem' }}>{t}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section site-section--line">
        <div className="site-wrap">
          <div className="site-head">
            <p className="site-eyebrow">Questions</p>
            <h2>Before you ask</h2>
          </div>
          <FaqList items={HOME_FAQS} />
        </div>
      </section>

      <section className="site-section site-section--line">
        <div className="site-wrap">
          <CtaBand />
          <p style={{ color: 'var(--text-tertiary)', marginTop: 22, display: 'flex', gap: 8, alignItems: 'center', fontSize: '.92rem' }}>
            <MessageSquare size={16} /> Prefer to write first? <Link to="/contact" style={{ color: 'var(--accent)', fontWeight: 650 }}>Send an enquiry</Link> and we will reply by email.
          </p>
        </div>
      </section>
    </>
  );
}

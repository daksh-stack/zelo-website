import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../components/usePageMeta.js';
import { ARTICLES, HOME_FAQS, SERVICES, STATS, WORK, readingTime } from '../data/siteData.js';
import { AiCore as SmallAiCore, CountUp, EnergyCube, ParticleCanvas } from '../components/cinematic.jsx';
import { ArrowRight, Play } from 'lucide-react';

import AiCore from "../components/Aicore.jsx";

import AgentHub from "../components/AgentHub.jsx";

export function Home() {
  usePageMeta(
    'ZeloAI — AI Agents, Apps & Ad Engines',
    'Custom AI agents, web apps, and Meta ad funnels that turn clicks into booked clients.',
    '/',
  );
  const [openFaq, setOpenFaq] = useState(0);
  const projects = WORK.filter((w) => w.label.startsWith('Selected project')).slice(0, 3);

  const onHeroMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--px', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    e.currentTarget.style.setProperty('--py', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };
  return (
    <>
      <section className="hero hero--portal" onMouseMove={onHeroMove}>
        <ParticleCanvas />
        <div className="site-wrap hero-wrap">
          <div className="hero-grid hero-grid--portal">
            <div className="hero-copy">
              <div className="hero-badge" data-hero-reveal>
                <span className="hero-badge-dot" aria-hidden="true" />
                <span>AI Automation Agency</span>
              </div>
              <h1 className="hero-headline">
                <span className="hero-line"><span>AI Agents</span></span>
                <span className="hero-line"><span>That Never</span></span>
                <span className="hero-line"><span className="hero-accent">Sleep.</span></span>
              </h1>
              <p className="hero-sub" data-hero-reveal>
                We build <strong>AI agents, web apps and Meta lead systems</strong> that reply, follow up and book meetings automatically.
              </p>
              <div className="site-cta-row hero-cta-row" data-hero-reveal>
                <Link className="btn hero-btn-primary" to="/contact">
                  <span>Book Free Audit</span>
                  <span className="hero-btn-arrow" aria-hidden="true"><ArrowRight size={15} /></span>
                </Link>
                <Link className="btn hero-btn-secondary" to="/demo">
                  <span className="hero-btn-play" aria-hidden="true"><Play size={12} fill="currentColor" /></span>
                  <span>Watch Demo</span>
                </Link>
              </div>
              <div className="hero-metrics" data-hero-reveal>
                <div className="hero-metric">
                  <strong>24/7</strong>
                  <span>Always On</span>
                </div>
                <div className="hero-metric">
                  <strong>{STATS[1][0]}</strong>
                  <span>{STATS[1][1]}</span>
                </div>
                <div className="hero-metric">
                  <strong>{STATS[0][0]}</strong>
                  <span>{STATS[0][1]}</span>
                </div>
              </div>
            </div>
            <div className="hero-visual hero-visual--portal">
              <AiCore />
            </div>
          </div>
        </div>
      </section>
      <section className="site-section site-section--hub">
        <div className="site-wrap">
          <div className="hero-hub"><AgentHub /></div>
        </div>
      </section>
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((n) => (
            <span key={n}>AI Agents <b>✦</b> WhatsApp Automation <b>✦</b> Meta Lead Systems <b>✦</b> Websites &amp; Apps <b>✦</b> Lead Management <b>✦</b> Follow-ups on Autopilot <b>✦</b></span>
          ))}
        </div>
      </div>

      <section className="site-section site-section--line">
        <div className="site-wrap">
          <div className="site-head">
            <p className="site-eyebrow">What We Do</p>
            <h2>Three Ways We Grow Your Business</h2>
            <p>We build custom systems that bring in customers and book them for you.</p>
          </div>
          <div className="grid-3">
            {SERVICES.map((s, i) => (
              <article className="card hoverable hud-card" data-tilt key={s.slug}>
                <span className="hud-corner hud-corner--tl" aria-hidden="true" />
                <span className="hud-corner hud-corner--br" aria-hidden="true" />
                <EnergyCube blue={i % 2 === 1} />
                <p className="card-num">PROTOCOL {s.num}</p>
                <h3>{s.name}</h3>
                <p>{s.short}</p>
                <Link className="card-link" to={`/services/${s.slug}`}>See how it works →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section site-section--alt">
        <div className="site-wrap">
          <div className="site-head">
            <p className="site-eyebrow">Why ZeloAI</p>
            <h2>Your Business, Running Without the Busywork</h2>
            <p>We build custom automation around how your business already works.</p>
          </div>
          <div className="compare">
            <article className="card card--before" data-tag="BEFORE">
              <h3>Doing It Manually</h3>
              <ul className="x-list">
                <li>Replies take hours or days</li>
                <li>Leads get lost between apps and spreadsheets</li>
                <li>Your team repeats the same tasks every day</li>
                <li>Generic tools that don’t fit how you work</li>
              </ul>
              <p className="big">Hours<small>to reply to a lead</small></p>
            </article>
            <article className="card card--after" data-tag="AFTER">
              <h3>Built Around Your Business<span className="badge badge-orange">Made for You</span></h3>
              <ul className="check-list">
                <li>Custom workflows designed for your process</li>
                <li>Leads get a reply in seconds</li>
                <li>Follow-ups and bookings run on their own</li>
                <li>Your tools connected, your team free for real work</li>
              </ul>
              <p className="big">Seconds<small>to reply to a lead</small></p>
            </article>
          </div>
          <div className="stats" style={{ marginTop: 26 }}>
            {STATS.map(([v, l]) => (
              <div className="stat" key={l}><CountUp value={v} /><span>{l}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section site-section--line">
        <div className="site-wrap">
          <div className="site-head">
            <p className="site-eyebrow">Process</p>
            <h2>Audit. Build. Automate. Scale.</h2>
            <p>A clear sequence, no black box — you see what is being built and why at every step.</p>
          </div>
          <div className="timeline">
            {[
              ['01', 'Audit', 'We trace your current lead journey and find where enquiries stall or disappear.'],
              ['02', 'Build', 'Custom agents, pages and workflows designed around how your business already works.'],
              ['03', 'Automate', 'Replies, booking, CRM updates and follow-ups run on their own, with human handover rules.'],
              ['04', 'Scale', 'Review the logs, tighten the system, and extend it to the next process on your list.'],
            ].map(([n, t, d]) => (
              <div className="timeline-step" key={n}>
                <div className="timeline-node">{n}</div>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section">
        <div className="site-wrap">
          <div className="site-head">
            <p className="site-eyebrow">Selected Projects</p>
            <h2>Built, Shipped, Live</h2>
            <p>Real products and platforms from our GitHub — explore the full portfolio and case studies.</p>
          </div>
          <div className="grid-3">
            {projects.map((w) => (
              <article className="card hoverable" key={w.slug}>
                <p className="cat">{w.label.replace('Selected project — ', '')}</p>
                <h3 style={{ marginTop: 10 }}>{w.title}</h3>
                <p>{w.summary}</p>
                <Link className="card-link" to={`/work/${w.slug}`}>View project →</Link>
              </article>
            ))}
          </div>
          <div style={{ marginTop: 30 }}><Link className="btn btn-ghost" to="/work">See all work →</Link></div>
        </div>
      </section>

      <section className="site-section site-section--line">
        <div className="site-wrap two-col">
          <div>
            <div className="site-head" style={{ marginBottom: 24 }}>
              <p className="site-eyebrow">FAQ</p>
              <h2>Questions, Answered Straight</h2>
            </div>
            {HOME_FAQS.map(([q, a], i) => (
              <div className="faq" key={q}>
                <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i}>
                  {q}<span>{openFaq === i ? '−' : '+'}</span>
                </button>
                {openFaq === i && <p className="faq-body">{a}</p>}
              </div>
            ))}
          </div>
          <div>
            <div className="site-head" style={{ marginBottom: 24 }}>
              <p className="site-eyebrow">Insights</p>
              <h2>From the Playbook</h2>
            </div>
            <div style={{ display: 'grid', gap: 16 }}>
              {ARTICLES.slice(0, 3).map((a) => (
                <article className="card hoverable" key={a.slug}>
                  <p className="meta-line"><span className="cat">{a.category}</span><span>{readingTime(a)} min read</span></p>
                  <h3>{a.title}</h3>
                  <p>{a.excerpt}</p>
                  <Link className="card-link" to={`/insights/${a.slug}`}>Read article →</Link>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="site-section" style={{ paddingTop: 0 }}>
        <div className="site-wrap">
          <div className="cta-band">
            <div className="cta-core"><SmallAiCore small /></div>
            <p className="site-eyebrow">Free 30-Minute Call</p>
            <h2>Ready to Put Your Busywork on Autopilot?</h2>
            <p>Book a free 30-minute call. We’ll look at how your business runs today and show you what we can build to automate it.</p>
            <div className="site-cta-row" style={{ justifyContent: 'center' }}>
              <Link className="btn btn-primary" to="/contact">Book Your Free Audit →</Link>
              <Link className="btn btn-ghost" to="/demo">Try Live Demo ↗</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

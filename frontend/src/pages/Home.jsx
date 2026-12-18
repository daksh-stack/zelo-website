import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../components/usePageMeta';
import { ARTICLES, HOME_FAQS, SERVICES, STATS, WORK, readingTime } from '../data/siteData';


function AgentHub() {
  const [reduced] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [score, setScore] = useState(reduced ? 94 : 0);
  const [timer, setTimer] = useState(reduced ? 4 : 0);
  useEffect(() => {
    if (reduced) return undefined;
    const start = performance.now();
    const id = setInterval(() => {
      const cycle = ((performance.now() - start) / 1000) % 6; // 4s run + 2s hold
      const t = Math.min(cycle, 4);
      setTimer(t);
      setScore(Math.round((t / 4) * 94));
    }, 50);
    return () => clearInterval(id);
  }, [reduced]);
  const inputs = ['Instagram Ad', 'Website Form', 'WhatsApp Message'];
  const outputs = ['Meeting booked', 'CRM updated'];
  return (
    <div className="hub reveal" aria-label="Illustrative demo of the AI Agent Hub">
      <div className="hub-head">
        <div><h3>AI Agent Hub</h3><p>Autonomous Core</p></div>
        <span className="score" aria-label={`Lead score ${score} out of 100`}>Score {score}/100</span>
      </div>
      <div className="hub-network" aria-hidden="true">
        <div className="hub-col">
          {inputs.map((label) => <div className="hub-node" key={label}>{label} <span>✓</span></div>)}
        </div>
        <svg className="hub-svg" viewBox="0 0 220 168" preserveAspectRatio="none" role="presentation">
          <defs>
            <path id="hub-in-0" d="M0,28 C70,28 80,84 110,84" />
            <path id="hub-in-1" d="M0,84 L110,84" />
            <path id="hub-in-2" d="M0,140 C70,140 80,84 110,84" />
            <path id="hub-out-0" d="M110,84 C150,84 150,42 220,42" />
            <path id="hub-out-1" d="M110,84 C150,84 150,126 220,126" />
          </defs>
          {['hub-in-0','hub-in-1','hub-in-2','hub-out-0','hub-out-1'].map((id) => (
            <use key={id} href={`#${id}`} className="hub-path" />
          ))}
          {!reduced && ['hub-in-0','hub-in-1','hub-in-2','hub-out-0','hub-out-1'].map((id, i) => (
            <circle key={id} r="4" className={i < 3 ? 'hub-particle' : 'hub-particle blue'}>
              <animateMotion dur="2.2s" begin={`${i * 0.35}s`} repeatCount="indefinite">
                <mpath href={`#${id}`} />
              </animateMotion>
            </circle>
          ))}
          <circle cx="110" cy="84" r="17" className="hub-core" />
          <circle cx="110" cy="84" r="17" className="hub-core-ring" />
          <text x="110" y="89" textAnchor="middle" className="hub-core-text">AI</text>
        </svg>
        <div className="hub-col hub-col--out">
          {outputs.map((label) => <div className="hub-node out" key={label}><b>✓</b> {label}</div>)}
          <div className="hub-node out"><b>✓</b> Follow-up sent</div>
        </div>
        <span className="hub-timer" aria-hidden="true">⏱ {timer.toFixed(1)}s</span>
      </div>
      <div className="hub-booked"><span>Booked in 4s</span><span className="t">✓</span></div>
      <p className="hub-caption">Illustrative demo — example flow, not a live connection to your calendar or CRM.</p>
    </div>
  );
}

export function Home() {
  usePageMeta(
    'ZeloAI — AI Agents, Apps & Ad Engines',
    'Custom AI agents, web apps, and Meta ad funnels that turn clicks into booked clients.',
    '/',
  );
  const [openFaq, setOpenFaq] = useState(0);
  const projects = WORK.filter((w) => w.label.startsWith('Selected project')).slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="site-wrap hero-grid">
          <div className="reveal">
            <p className="site-eyebrow">AI Agents • Web &amp; Apps • Meta Lead Systems</p>
            <h1>
              We Build <span className="accent">AI Agents</span>, Apps &amp;{' '}
              <span className="accent-blue">Ad Engines</span> That Scale Your Revenue on Autopilot.
            </h1>
            <p className="hero-sub">
              Custom AI agents, web apps, and Meta ad funnels that turn clicks into booked clients.
            </p>
            <div className="site-cta-row">
              <Link className="btn btn-primary" to="/contact">Get Your Free Growth Audit ↗</Link>
              <Link className="btn btn-ghost" to="/demo">Try Live AI Demo →</Link>
            </div>
          </div>
          <AgentHub />
        </div>
      </section>

      <section className="site-section site-section--line">
        <div className="site-wrap">
          <div className="site-head">
            <p className="site-eyebrow">What We Do</p>
            <h2>Three Ways We Grow Your Business</h2>
            <p>We build custom systems that bring in customers and book them for you.</p>
          </div>
          <div className="grid-3">
            {SERVICES.map((s) => (
              <article className="card hoverable" key={s.slug}>
                <p className="card-num">{s.num}</p>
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
            <article className="card">
              <h3>Doing It Manually</h3>
              <ul className="x-list">
                <li>Replies take hours or days</li>
                <li>Leads get lost between apps and spreadsheets</li>
                <li>Your team repeats the same tasks every day</li>
                <li>Generic tools that don’t fit how you work</li>
              </ul>
              <p className="big">Hours<small>to reply to a lead</small></p>
            </article>
            <article className="card">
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
              <div className="stat" key={l}><b>{v}</b><span>{l}</span></div>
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

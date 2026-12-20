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
  const inputs = ['Instagram Ad', 'Website Form', 'WhatsApp'];
  const outputs = ['Meeting booked', 'CRM updated', 'Follow-up sent'];
  const inPaths = [
    'M204,43 C242,43 242,120 264,120',
    'M204,120 L264,120',
    'M204,197 C242,197 242,120 264,120',
  ];
  const outPaths = [
    'M336,120 C358,120 358,43 396,43',
    'M336,120 L396,120',
    'M336,120 C358,120 358,197 396,197',
  ];
  return (
    <div className="hub reveal" aria-label="Illustrative demo of the AI Agent Hub">
      <div className="hub-head">
        <div className="hub-title">
          <h3>AI Agent Hub</h3>
          <p><span className="hub-live-dot" aria-hidden="true" />Autonomous Core</p>
        </div>
        <div className="hub-head-meta">
          <span className="score" aria-label={`Lead score ${score} out of 100`}>Score&nbsp;<b>{score}</b>/100</span>
          <span className="hub-timer" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><circle cx="12" cy="13" r="8" /><path d="M12 9v4l2.5 2.5M9 2h6" /></svg>
            {timer.toFixed(1)}s
          </span>
        </div>
      </div>
      <div className="hub-network" aria-hidden="true">
        <svg className="hub-svg" viewBox="0 0 600 240" preserveAspectRatio="none" role="presentation">
          <defs>
            {inPaths.map((d, i) => <path key={d} id={`hub-in-${i}`} d={d} />)}
            {outPaths.map((d, i) => <path key={d} id={`hub-out-${i}`} d={d} />)}
          </defs>
          {inPaths.map((d, i) => <use key={d} href={`#hub-in-${i}`} className="hub-path hub-path--in" />)}
          {outPaths.map((d, i) => <use key={d} href={`#hub-out-${i}`} className="hub-path hub-path--out" />)}
          {[43, 120, 197].map((y) => <circle key={`a${y}`} cx="204" cy={y} r="3.5" className="hub-port hub-port--in" />)}
          {[43, 120, 197].map((y) => <circle key={`b${y}`} cx="396" cy={y} r="3.5" className="hub-port hub-port--out" />)}
          {!reduced && [...inPaths.map((_, i) => `hub-in-${i}`), ...outPaths.map((_, i) => `hub-out-${i}`)].map((id, i) => (
            <circle key={id} r="4" className={i < 3 ? 'hub-particle' : 'hub-particle blue'}>
              <animateMotion dur="2.4s" begin={`${(i % 3) * 0.45 + (i > 2 ? 0.9 : 0)}s`} repeatCount="indefinite">
                <mpath href={`#${id}`} />
              </animateMotion>
            </circle>
          ))}
        </svg>
        {inputs.map((label, i) => (
          <div className={`hub-node hub-node--in hub-row-${i}`} key={label}>
            <span className="hub-node-label">{label}</span>
            <span className="hub-check">✓</span>
          </div>
        ))}
        <div className="hub-core-node"><span>AI</span></div>
        {outputs.map((label, i) => (
          <div className={`hub-node hub-node--out hub-row-${i}`} key={label}>
            <span className="hub-check">✓</span>
            <span className="hub-node-label">{label}</span>
          </div>
        ))}
      </div>
      <div className="hub-booked">
        <span className="hub-booked-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>
        </span>
        <span className="hub-booked-text"><b>Booked in 4s</b><small>Meeting, CRM &amp; follow-up — handled</small></span>
        <span className="hub-booked-check" aria-hidden="true">✓</span>
        <span className="hub-booked-progress" aria-hidden="true" />
      </div>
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

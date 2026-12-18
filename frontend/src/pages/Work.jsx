import { Link, Navigate, useParams } from 'react-router-dom';
import { usePageMeta } from '../components/usePageMeta';
import { CASE_STUDIES, STATS, WORK } from '../data/siteData';

export function Work() {
  usePageMeta('Our Work — ZeloAI', 'Case studies, outcomes and selected projects built by ZeloAI.', '/work');
  const projects = WORK.filter((w) => w.label.startsWith('Selected project'));
  const patterns = WORK.filter((w) => w.label.startsWith('System pattern'));
  return (
    <>
      <section className="page-hero">
        <div className="site-wrap">
          <p className="site-eyebrow">Case Studies &amp; Outcomes</p>
          <h1>Real Results. Real Clients.<br /><span className="accent">Measurable Revenue.</span></h1>
          <p className="site-lede">Every project we take on is measured by a single metric: ROI. Here is what we have built and delivered for ambitious founders.</p>
        </div>
      </section>
      <section style={{ paddingBottom: 24 }}>
        <div className="site-wrap">
          {CASE_STUDIES.map((c) => (
            <article className="case" key={c.title}>
              <p className="cat">{c.industry}</p>
              <h3>{c.title}</h3>
              <div className="case-grid">
                <div><h4>The Bottleneck</h4><p>{c.bottleneck}</p></div>
                <div><h4>Our Architectural Solution</h4><p>{c.solution}</p></div>
              </div>
              <div className="metric-grid">
                {c.metrics.map(([v, l]) => <div className="metric" key={l}><b>{v}</b><span>{l}</span></div>)}
              </div>
              <div className="chips">{c.tech.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
            </article>
          ))}
          <div className="stats" style={{ marginTop: 36 }}>
            {STATS.map(([v, l]) => <div className="stat" key={l}><b>{v}</b><span>{l}</span></div>)}
          </div>
        </div>
      </section>
      <section className="site-section site-section--alt">
        <div className="site-wrap">
          <div className="site-head">
            <p className="site-eyebrow">Selected Projects</p>
            <h2>From Our GitHub</h2>
            <p>Products and platforms we have designed and built — open any project for the full story and source.</p>
          </div>
          <div className="grid-3">
            {projects.map((w) => (
              <article className="card hoverable" key={w.slug}>
                <p className="cat">{w.label.replace('Selected project — ', '')}</p>
                <h3 style={{ marginTop: 10 }}>{w.title}</h3>
                <p>{w.summary}</p>
                <div className="chips">{w.tech.slice(0, 3).map((t) => <span className="chip" key={t}>{t}</span>)}</div>
                <Link className="card-link" to={`/work/${w.slug}`}>View project →</Link>
              </article>
            ))}
          </div>
          <div className="site-head" style={{ marginTop: 64 }}>
            <p className="site-eyebrow">System Patterns</p>
            <h2>What We Build For Clients</h2>
          </div>
          <div className="grid-3">
            {patterns.map((w) => (
              <article className="card hoverable" key={w.slug}>
                <p className="cat">{w.label.replace('System pattern — ', '')}</p>
                <h3 style={{ marginTop: 10 }}>{w.title}</h3>
                <p>{w.summary}</p>
                <Link className="card-link" to={`/work/${w.slug}`}>View system →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="site-section">
        <div className="site-wrap">
          <div className="cta-band">
            <h2>Want Results Like These For Your Business?</h2>
            <p>Book a free strategy audit. We will map your bottlenecks and show you the exact blueprint to 3× your pipeline.</p>
            <Link className="btn btn-primary" to="/contact">Book Your Free Growth Audit →</Link>
          </div>
        </div>
      </section>
    </>
  );
}

export function WorkDetail() {
  const { slug } = useParams();
  const item = WORK.find((w) => w.slug === slug);
  usePageMeta(item ? `${item.title} — ZeloAI` : 'Work — ZeloAI', item ? item.summary : 'ZeloAI work.', `/work/${slug}`);
  if (!item) return <Navigate to="/404" replace />;
  const others = WORK.filter((w) => w.slug !== slug).slice(0, 3);
  return (
    <>
      <section className="page-hero">
        <div className="site-wrap">
          <p className="site-eyebrow">{item.label}</p>
          <h1 style={{ maxWidth: 860 }}>{item.title}</h1>
          <p className="site-lede">{item.summary}</p>
          <div className="chips">{item.tech.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
          <div className="site-cta-row" style={{ marginTop: 30 }}>
            {item.cta.external
              ? <a className="btn btn-primary" href={item.cta.href} target="_blank" rel="noreferrer">{item.cta.label} ↗</a>
              : <Link className="btn btn-primary" to={item.cta.href}>{item.cta.label} →</Link>}
            {item.repo && <a className="btn btn-ghost" href={item.repo} target="_blank" rel="noreferrer">GitHub repo ↗</a>}
          </div>
        </div>
      </section>
      <section className="site-section site-section--line" style={{ paddingTop: 64 }}>
        <div className="site-wrap">
          <article className="case" style={{ marginBottom: 0 }}>
            <div className="case-grid">
              <div><h4>The Bottleneck</h4><p>{item.challenge}</p></div>
              <div><h4>Our Architectural Solution</h4><p>{item.solution}</p></div>
            </div>
            <h4 style={{ marginTop: 34 }}>Outcomes</h4>
            <ul className="check-list">{item.outcomes.map((o) => <li key={o}>{o}</li>)}</ul>
          </article>
        </div>
      </section>
      <section className="site-section" style={{ paddingTop: 0 }}>
        <div className="site-wrap">
          <div className="site-head"><p className="site-eyebrow">More Work</p><h2>Keep Exploring</h2></div>
          <div className="grid-3">
            {others.map((w) => (
              <article className="card hoverable" key={w.slug}>
                <p className="cat">{w.label}</p>
                <h3 style={{ marginTop: 10 }}>{w.title}</h3>
                <p>{w.summary}</p>
                <Link className="card-link" to={`/work/${w.slug}`}>View →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

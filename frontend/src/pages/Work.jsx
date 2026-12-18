import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { CtaBand, Reveal } from '../components/SiteLayout';
import { usePageMeta } from '../components/usePageMeta';
import { WORK } from '../data/siteData';

export function Work() {
  usePageMeta(
    'Selected Work — Zelo',
    'Selected projects built by our founder, plus the system patterns behind Zelo services. Real links, no invented clients or results.',
    '/work',
  );
  return (
    <>
      <section className="page-hero">
        <div className="site-wrap">
          <p className="site-eyebrow">Selected projects</p>
          <h1 style={{ maxWidth: 820 }}>Work we have built. Patterns we build on.</h1>
          <p className="site-lede">
            Selected projects from our founder's portfolio — each linked to its live site or
            source — plus the exact system patterns behind each Zelo service. No invented
            logos, clients or numbers.
          </p>
        </div>
      </section>
      <section className="site-section site-section--line" style={{ paddingTop: 24 }}>
        <div className="site-wrap">
          <div className="grid-2">
            {WORK.map((w, i) => (
              <Reveal key={w.slug} delay={(i % 2) * 0.07}>
                <Link className="card" to={`/work/${w.slug}`} style={{ height: '100%' }}>
                  <p className="meta-line"><span className="cat">{w.label}</span></p>
                  <h3 style={{ marginTop: 14, fontSize: '1.35rem' }}>{w.title}</h3>
                  <p>{w.summary}</p>
                  <div className="tag-row">
                    {w.tech.slice(0, 4).map((t) => <span className="tag" key={t}>{t}</span>)}
                  </div>
                  <span className="card-link">View details <ArrowRight size={16} /></span>
                </Link>
              </Reveal>
            ))}
          </div>
          <div style={{ marginTop: 56 }}>
            <CtaBand
              title="Want a system like this in your business?"
              text="Tell us where enquiries stall today. We will show you the build that fixes it — scope, timeline and honest expectations included."
            />
          </div>
        </div>
      </section>
    </>
  );
}

export function WorkDetail() {
  const { slug } = useParams();
  const item = WORK.find((w) => w.slug === slug);
  usePageMeta(
    item ? `${item.title} — Zelo Work` : 'Work — Zelo',
    item ? item.summary : 'Zelo selected work',
    `/work/${slug || ''}`,
  );
  if (!item) return <Navigate to="/404" replace />;
  const others = WORK.filter((w) => w.slug !== item.slug);

  return (
    <>
      <section className="page-hero">
        <div className="site-wrap">
          <p className="meta-line"><span className="cat">{item.label}</span></p>
          <h1 style={{ maxWidth: 860, marginTop: 16 }}>{item.title}</h1>
          <p className="site-lede">{item.summary}</p>
          <div className="site-cta-row" style={{ marginTop: 30 }}>
            {item.cta.external ? (
              <a className="btn btn-primary" href={item.cta.href} target="_blank" rel="noreferrer">{item.cta.label} <ArrowRight size={17} /></a>
            ) : (
              <Link className="btn btn-primary" to={item.cta.href}>{item.cta.label} <ArrowRight size={17} /></Link>
            )}
            <Link className="btn btn-ghost" to="/work">All work</Link>
          </div>
        </div>
      </section>
      <section className="site-section site-section--line" style={{ paddingTop: 24 }}>
        <div className="site-wrap two-col">
          <div>
            <h2>The challenge</h2>
            <div className="prose" style={{ marginTop: 16 }}><p>{item.challenge}</p></div>
            <h2 style={{ marginTop: 44 }}>What we built</h2>
            <div className="prose" style={{ marginTop: 16 }}><p>{item.solution}</p></div>
          </div>
          <aside className="card sticky-card">
            <h3>Technology</h3>
            <div className="tag-row">
              {item.tech.map((t) => <span className="tag" key={t}>{t}</span>)}
            </div>
            <h3 style={{ marginTop: 30 }}>Outcomes</h3>
            <ul className="check-list">
              {item.outcomes.map((o) => <li key={o}><Check size={18} /> {o}</li>)}
            </ul>
          </aside>
        </div>
      </section>
      <section className="site-section site-section--line">
        <div className="site-wrap">
          <div className="site-head"><p className="site-eyebrow">More work</p><h2>Keep exploring</h2></div>
          <div className="grid-3">
            {others.map((w) => (
              <Link className="card" key={w.slug} to={`/work/${w.slug}`}>
                <p className="meta-line"><span className="cat">{w.label}</span></p>
                <h3 style={{ marginTop: 12 }}>{w.title}</h3>
                <p>{w.summary}</p>
                <span className="card-link">View details <ArrowRight size={16} /></span>
              </Link>
            ))}
          </div>
          <div style={{ marginTop: 56 }}><CtaBand /></div>
        </div>
      </section>
    </>
  );
}

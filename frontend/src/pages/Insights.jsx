import { Fragment, useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, Check, Search, Share2 } from 'lucide-react';
import { CtaBand, Reveal } from '../components/SiteLayout';
import { usePageMeta } from '../components/usePageMeta';
import { ARTICLES, readingTime } from '../data/siteData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { routeByPath } from '../data/seo';

const CATEGORIES = ['All', ...new Set(ARTICLES.map((a) => a.category))];
const fmtDate = (iso) => new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', {
  day: 'numeric', month: 'long', year: 'numeric',
});

export function Insights() {
  usePageMeta(
    'Insights — Zelo on AI Automation, Websites & Meta Ads',
    'Practical writing on speed to lead, Meta ad follow-up, website conversion and where automation actually pays.',
    '/insights',
  );
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARTICLES.filter((a) => {
      if (category !== 'All' && a.category !== category) return false;
      if (!q) return true;
      const haystack = `${a.title} ${a.excerpt} ${a.category} ${a.sections.flatMap(([h, ps]) => [h, ...ps]).join(' ')}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [category, query]);

  return (
    <>
      <section className="page-hero">
        <div className="site-wrap">
          <p className="site-eyebrow">Insights</p>
          <h1 style={{ maxWidth: 820 }}>Practical thinking on leads, follow-up and growth systems.</h1>
          <p className="site-lede">Written from how we build — no hype, no invented statistics.</p>
        </div>
      </section>
      <section className="site-section site-section--line" style={{ paddingTop: 24 }}>
        <div className="site-wrap">
          <div className="filter-row">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                className={`filter-btn${category === c ? ' active' : ''}`}
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
              >
                {c}
              </button>
            ))}
            <label className="search-box">
              <Search size={17} aria-hidden="true" />
              <input
                type="search"
                placeholder="Search articles…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search articles"
              />
            </label>
          </div>

          {results.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: 48 }}>
              <h3>No articles match that search</h3>
              <p>Try a different keyword, or browse a category above.</p>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                style={{ margin: '20px auto 0' }}
                onClick={() => { setQuery(''); setCategory('All'); }}
              >
                Clear search &amp; filters
              </button>
            </div>
          ) : (
            <div className="grid-2">
              {results.map((a, i) => (
                <Reveal key={a.slug} delay={(i % 2) * 0.06}>
                  <Link className="card" to={`/insights/${a.slug}`} style={{ height: '100%' }}>
                    <p className="meta-line">
                      <span className="cat">{a.category}</span>
                      <span>{fmtDate(a.date)}</span>
                      <span>{readingTime(a)} min read</span>
                    </p>
                    <h3 style={{ marginTop: 14, fontSize: '1.3rem', lineHeight: 1.3 }}>{a.title}</h3>
                    <p>{a.excerpt}</p>
                    <span className="card-link">Read article <ArrowRight size={16} /></span>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
          <p style={{ marginTop: 32 }}>Related: <Link to="/services/ai-automation">AI Automation</Link> · <Link to="/services/lead-management-automation">Lead Management Automation</Link> · <Link to="/locations/indore">AI automation in Indore</Link></p>
          <div style={{ marginTop: 56 }}><CtaBand /></div>
        </div>
      </section>
    </>
  );
}

export function InsightDetail() {
  const { slug } = useParams();
  const articleItem = ARTICLES.find((a) => a.slug === slug);
  const [copied, setCopied] = useState(false);
  const route = routeByPath(`/insights/${slug}`);
  usePageMeta(
    route ? route.title : 'Insights — ZeloAI',
    route ? route.description : 'ZeloAI insights',
    `/insights/${slug || ''}`,
    route ? route.schema : undefined,
  );
  if (!articleItem) return <Navigate to="/404" replace />;

  const related = ARTICLES.filter((a) => a.slug !== articleItem.slug)
    .sort((a, b) => (b.category === articleItem.category) - (a.category === articleItem.category))
    .slice(0, 2);

  const share = async () => {
    const url = `https://www.zelo.co.in/insights/${articleItem.slug}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: articleItem.title, text: articleItem.excerpt, url });
        return;
      } catch {
        /* user cancelled or share unavailable — fall through to copy */
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <article>
        <section className="page-hero">
          <div className="site-wrap" style={{ maxWidth: 860 }}>
            <Breadcrumbs items={[['Home', '/'], ['Insights', '/insights'], [articleItem.title, `/insights/${articleItem.slug}`]]} />
            <p className="meta-line">
              <span className="cat">{articleItem.category}</span>
              <span>By Daksh Hardiya</span>
              <span>{fmtDate(articleItem.date)}</span>
              <span>{readingTime(articleItem)} min read</span>
            </p>
            <h1 style={{ marginTop: 18, fontSize: 'clamp(2rem, 4.4vw, 3.2rem)' }}>{articleItem.title}</h1>
            <p className="site-lede" style={{ marginTop: 18 }}>{articleItem.excerpt}</p>
            <button type="button" className="btn btn-ghost btn-sm" style={{ marginTop: 26 }} onClick={share}>
              {copied ? <Check size={16} /> : <Share2 size={16} />}
              {copied ? 'Link copied' : 'Share article'}
            </button>
          </div>
        </section>
        <section className="site-section site-section--line" style={{ paddingTop: 24 }}>
          <div className="site-wrap" style={{ maxWidth: 860 }}>
            <div className="prose">
              {articleItem.sections.map(([heading, paras]) => (
                <Fragment key={heading}>
                  <h2>{heading}</h2>
                  {paras.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
                </Fragment>
              ))}
            </div>
          </div>
        </section>
      </article>
      <section className="site-section site-section--line">
        <div className="site-wrap">
          <div className="site-head"><p className="site-eyebrow">Related</p><h2>Keep reading</h2></div>
          <div className="grid-2">
            {related.map((a) => (
              <Link className="card" key={a.slug} to={`/insights/${a.slug}`}>
                <p className="meta-line">
                  <span className="cat">{a.category}</span>
                  <span>{readingTime(a)} min read</span>
                </p>
                <h3 style={{ marginTop: 12 }}>{a.title}</h3>
                <p>{a.excerpt}</p>
                <span className="card-link">Read article <ArrowRight size={16} /></span>
              </Link>
            ))}
          </div>
          <p style={{ marginTop: 32 }}>Related: <Link to="/services/ai-automation">AI Automation</Link> · <Link to="/services/lead-management-automation">Lead Management Automation</Link> · <Link to="/locations/indore">AI automation in Indore</Link></p>
          <div style={{ marginTop: 56 }}><CtaBand /></div>
        </div>
      </section>
    </>
  );
}

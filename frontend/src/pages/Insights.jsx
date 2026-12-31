import { Fragment, useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, Check, Search, Share2, X } from 'lucide-react';
import { CtaBand, Reveal } from '../components/SiteLayout';
import { usePageMeta } from '../components/usePageMeta';
import { ARTICLES, readingTime } from '../data/siteData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { routeByPath } from '../data/seo';
import './Insights.css';

const CATEGORIES = ['All', ...new Set(ARTICLES.map((a) => a.category))];
const CATEGORY_COUNTS = ARTICLES.reduce(
  (acc, a) => {
    acc[a.category] = (acc[a.category] || 0) + 1;
    return acc;
  },
  { All: ARTICLES.length },
);

const fmtDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

function renderInlineLinks(text) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, idx) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!match) return part;
    const [, label, href] = match;
    if (href.startsWith('/')) {
      return <Link key={`${href}-${idx}`} to={href}>{label}</Link>;
    }
    return (
      <a key={`${href}-${idx}`} href={href} target="_blank" rel="noreferrer">
        {label}
      </a>
    );
  });
}

function renderProseBlock(raw, key) {
  const text = raw.trim();
  if (text === '---') {
    return <hr key={key} style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '8px 0' }} />;
  }
  if (text.startsWith('> ')) {
    return (
      <blockquote key={key} className="insight-quote">
        {renderInlineLinks(text.slice(2))}
      </blockquote>
    );
  }
  if (text.startsWith('• ')) {
    return (
      <p key={key} className="insight-bullet">
        {renderInlineLinks(text.slice(2))}
      </p>
    );
  }
  return <p key={key}>{renderInlineLinks(text)}</p>;
}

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

  const isFiltered = category !== 'All' || query.trim() !== '';
  const featured = !isFiltered && results.length > 0 ? results[0] : null;
  const gridArticles = featured ? results.slice(1) : results;

  return (
    <>
      <section className="page-hero insights-hero">
        <div className="site-wrap">
          <p className="site-eyebrow">Insights</p>
          <h1>Practical thinking on leads, follow-up and growth systems.</h1>
          <p className="site-lede">Written from how we build — no hype, no invented statistics.</p>
        </div>
      </section>

      <section className="insights-section">
        <div className="site-wrap">
          <div className="insights-toolbar">
            <div className="insights-filters" role="group" aria-label="Filter articles by category">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`insights-pill${category === c ? ' active' : ''}`}
                  onClick={() => setCategory(c)}
                  aria-pressed={category === c}
                >
                  <span>{c}</span>
                  <span className="insights-pill-count">{CATEGORY_COUNTS[c]}</span>
                </button>
              ))}
            </div>

            <label className="insights-search">
              <Search size={16} className="insights-search-icon" aria-hidden="true" />
              <input
                type="search"
                placeholder="Search articles…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search articles"
              />
              {query && (
                <button
                  type="button"
                  className="insights-search-clear"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </label>
          </div>

          <div className="insights-status">
            <span>
              Showing {results.length} {results.length === 1 ? 'article' : 'articles'}
              {category !== 'All' ? ` in ${category}` : ''}
              {query.trim() ? ` matching “${query.trim()}”` : ''}
            </span>
            {isFiltered && (
              <button
                type="button"
                className="insights-reset-link"
                onClick={() => {
                  setQuery('');
                  setCategory('All');
                }}
              >
                Reset filters
              </button>
            )}
          </div>

          {results.length === 0 ? (
            <div className="insights-empty">
              <h3>No articles match that search</h3>
              <p>Try a different keyword, or browse one of the categories above.</p>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                style={{ marginTop: 20 }}
                onClick={() => {
                  setQuery('');
                  setCategory('All');
                }}
              >
                Clear search &amp; filters
              </button>
            </div>
          ) : (
            <>
              {featured && (
                <Reveal>
                  <Link className="insights-featured" to={`/insights/${featured.slug}`}>
                    <div>
                      <div className="meta-line" style={{ marginBottom: 10 }}>
                        <span className="insights-featured-badge">Featured</span>
                        <span className="cat">{featured.category}</span>
                      </div>
                      <h2>{featured.title}</h2>
                      <p className="insights-excerpt">{featured.excerpt}</p>
                    </div>
                    <div className="insights-featured-aside">
                      <div className="insights-featured-meta">
                        <span>{fmtDate(featured.date)}</span>
                        <span>{readingTime(featured)} min read</span>
                      </div>
                      <span className="card-link" style={{ marginTop: 0 }}>
                        Read article <ArrowRight size={16} />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              )}

              {gridArticles.length > 0 && (
                <div className="insights-grid">
                  {gridArticles.map((a, i) => (
                    <Reveal key={a.slug} delay={(i % 2) * 0.05}>
                      <Link className="insights-card" to={`/insights/${a.slug}`}>
                        <p className="meta-line">
                          <span className="cat">{a.category}</span>
                          <span>{fmtDate(a.date)}</span>
                          <span>{readingTime(a)} min read</span>
                        </p>
                        <h3>{a.title}</h3>
                        <p className="insights-excerpt">{a.excerpt}</p>
                        <span className="card-link">
                          Read article <ArrowRight size={16} />
                        </span>
                      </Link>
                    </Reveal>
                  ))}
                </div>
              )}
            </>
          )}

          <div className="insights-related">
            <span className="insights-related-label">Related Services</span>
            <div className="insights-related-links">
              <Link to="/services/ai-automation">AI Automation <ArrowRight size={14} /></Link>
              <Link to="/services/lead-management-automation">Lead Management <ArrowRight size={14} /></Link>
              <Link to="/locations/indore">AI Automation in Indore <ArrowRight size={14} /></Link>
            </div>
          </div>

          <div style={{ marginTop: 56 }}>
            <CtaBand />
          </div>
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
        <section className="page-hero insight-detail-hero">
          <div className="site-wrap" style={{ maxWidth: 820 }}>
            <Breadcrumbs
              items={[
                ['Home', '/'],
                ['Insights', '/insights'],
                [articleItem.title, `/insights/${articleItem.slug}`],
              ]}
            />
            <p className="meta-line">
              <span className="cat">{articleItem.category}</span>
              <span>By Daksh Hardiya</span>
              <span>{fmtDate(articleItem.date)}</span>
              <span>{readingTime(articleItem)} min read</span>
            </p>
            <h1 className="insight-detail-title">{articleItem.title}</h1>
            <p className="site-lede" style={{ marginTop: 18 }}>{articleItem.excerpt}</p>
            <div className="insight-detail-actions">
              <button type="button" className="btn btn-ghost btn-sm" onClick={share}>
                {copied ? <Check size={16} /> : <Share2 size={16} />}
                {copied ? 'Link copied' : 'Share article'}
              </button>
              <Link to="/insights" className="btn btn-ghost btn-sm">
                All insights
              </Link>
            </div>
          </div>
        </section>

        <section className="site-section site-section--line" style={{ paddingTop: 36 }}>
          <div className="site-wrap" style={{ maxWidth: 820 }}>
            <div className="prose">
              {articleItem.sections.map(([heading, paras]) => (
                <Fragment key={heading}>
                  <h2>{heading}</h2>
                  {paras.map((p, idx) => renderProseBlock(p, `${heading}-${idx}`))}
                </Fragment>
              ))}
            </div>
          </div>
        </section>
      </article>

      <section className="site-section site-section--line">
        <div className="site-wrap">
          <div className="site-head">
            <p className="site-eyebrow">Related</p>
            <h2>Keep reading</h2>
          </div>
          <div className="insights-grid">
            {related.map((a) => (
              <Link className="insights-card" key={a.slug} to={`/insights/${a.slug}`}>
                <p className="meta-line">
                  <span className="cat">{a.category}</span>
                  <span>{readingTime(a)} min read</span>
                </p>
                <h3>{a.title}</h3>
                <p className="insights-excerpt">{a.excerpt}</p>
                <span className="card-link">
                  Read article <ArrowRight size={16} />
                </span>
              </Link>
            ))}
          </div>

          <div className="insights-related">
            <span className="insights-related-label">Related Services</span>
            <div className="insights-related-links">
              <Link to="/services/ai-automation">AI Automation <ArrowRight size={14} /></Link>
              <Link to="/services/lead-management-automation">Lead Management <ArrowRight size={14} /></Link>
              <Link to="/locations/indore">AI Automation in Indore <ArrowRight size={14} /></Link>
            </div>
          </div>

          <div style={{ marginTop: 56 }}>
            <CtaBand />
          </div>
        </div>
      </section>
    </>
  );
}

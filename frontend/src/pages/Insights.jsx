
import { Fragment, useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Search,
  Share2,
  X,
  Clock3,
  CalendarDays,
  BookOpen,
} from 'lucide-react';

import { CtaBand, Reveal } from '../components/SiteLayout';
import { usePageMeta } from '../components/usePageMeta';
import { ARTICLES, readingTime } from '../data/siteData';

const CATEGORIES = ['All', ...new Set(ARTICLES.map((a) => a.category))];

const fmtDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

/* =========================================
   INSIGHTS LISTING PAGE
========================================= */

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

    return ARTICLES.filter((article) => {
      if (category !== 'All' && article.category !== category) {
        return false;
      }

      if (!q) return true;

      const haystack = [
        article.title,
        article.excerpt,
        article.category,
        ...article.sections.flatMap(([heading, paragraphs]) => [
          heading,
          ...paragraphs,
        ]),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [category, query]);

  const isDefaultView = category === 'All' && !query.trim();

  const featured = isDefaultView ? results[0] : null;

  const remaining = featured ? results.slice(1) : results;

  const clearFilters = () => {
    setCategory('All');
    setQuery('');
  };

  return (
    <>
      {/* HERO SECTION */}

      <section className="page-hero">
        <div className="site-wrap">
          <Reveal>
            <p className="site-eyebrow">
              Zelo Journal / Insights
            </p>

            <h1 style={{ maxWidth: 820 }}>
              Practical thinking on leads, follow-up and growth systems.
            </h1>

            <p
              className="site-lede"
              style={{ maxWidth: 620 }}
            >
              Ideas, strategies and practical perspectives on building
              better business systems with technology and automation.
            </p>

            <div className="insights-hero-stats">
              <span>
                <BookOpen size={16} />
                {ARTICLES.length} Articles
              </span>

              <span>
                <Clock3 size={16} />
                Practical insights
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* MAIN CONTENT */}

      <section
        className="site-section site-section--line"
        style={{ paddingTop: 32 }}
      >
        <div className="site-wrap">

          {/* FILTER + SEARCH TOOLBAR */}

          <div className="insights-toolbar">

            <div className="insights-category-list">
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
            </div>

            <label className="insights-search">
              <Search size={18} aria-hidden="true" />

              <input
                type="search"
                placeholder="Search insights..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search articles"
              />

              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setQuery('')}
                >
                  <X size={16} />
                </button>
              )}
            </label>

          </div>

          {/* RESULTS HEADING */}

          <div className="insights-results-header">
            <div>
              <p className="site-eyebrow">
                Explore our thinking
              </p>

              <h2>
                {query
                  ? 'Search results'
                  : category === 'All'
                    ? 'Latest insights'
                    : category}
              </h2>
            </div>

            <p className="insights-results-count" aria-live="polite">
              {results.length}{' '}
              {results.length === 1 ? 'article' : 'articles'} found
            </p>
          </div>

          {/* EMPTY STATE */}

          {results.length === 0 && (
            <div className="card insights-empty">
              <Search size={30} />

              <h3>No articles found</h3>

              <p>
                We couldn't find anything matching your search.
                Try another keyword or explore a different category.
              </p>

              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={clearFilters}
              >
                Clear all filters
              </button>
            </div>
          )}

          {/* FEATURED ARTICLE */}

          {featured && (
            <Reveal>
              <Link
                to={`/insights/${featured.slug}`}
                className="card insights-featured"
              >
                <div className="insights-featured-top">
                  <span className="site-eyebrow">
                    Featured insight
                  </span>

                  <span className="cat">
                    {featured.category}
                  </span>
                </div>

                <h2>
                  {featured.title}
                </h2>

                <p>
                  {featured.excerpt}
                </p>

                <div className="insights-featured-bottom">
                  <div className="meta-line">
                    <span>{fmtDate(featured.date)}</span>
                    <span>{readingTime(featured)} min read</span>
                  </div>

                  <span className="card-link">
                    Explore insight
                    <ArrowRight size={17} />
                  </span>
                </div>
              </Link>
            </Reveal>
          )}

          {/* ARTICLE GRID */}

          {remaining.length > 0 && (
            <div className="grid-2 insights-grid">
              {remaining.map((article, index) => (
                <Reveal
                  key={article.slug}
                  delay={(index % 2) * 0.06}
                >
                  <Link
                    className="card insights-card"
                    to={`/insights/${article.slug}`}
                  >
                    <div className="insights-card-top">
                      <span className="cat">
                        {article.category}
                      </span>

                      <span className="insights-card-date">
                        {fmtDate(article.date)}
                      </span>
                    </div>

                    <h3>
                      {article.title}
                    </h3>

                    <p className="insights-card-excerpt">
                      {article.excerpt}
                    </p>

                    <div className="insights-card-bottom">
                      <span className="insights-reading-time">
                        <Clock3 size={14} />
                        {readingTime(article)} min read
                      </span>

                      <span className="card-link">
                        Read article
                        <ArrowRight size={16} />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}

          {/* CTA */}

          <div className="insights-cta">
            <CtaBand />
          </div>

        </div>
      </section>
    </>
  );
}

/* =========================================
   INDIVIDUAL ARTICLE PAGE
========================================= */

export function InsightDetail() {
  const { slug } = useParams();

  const articleItem = ARTICLES.find((a) => a.slug === slug);

  const [copied, setCopied] = useState(false);

  usePageMeta(
    articleItem
      ? `${articleItem.title} — Zelo Insights`
      : 'Insights — Zelo',

    articleItem
      ? articleItem.excerpt
      : 'Zelo insights',

    `/insights/${slug || ''}`,
  );

  if (!articleItem) {
    return <Navigate to="/404" replace />;
  }

  const related = ARTICLES
    .filter((a) => a.slug !== articleItem.slug)
    .sort(
      (a, b) =>
        Number(b.category === articleItem.category) -
        Number(a.category === articleItem.category),
    )
    .slice(0, 2);

  const share = async () => {
    const url = `${window.location.origin}/insights/${articleItem.slug}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: articleItem.title,
          text: articleItem.excerpt,
          url,
        });

        return;
      } catch (error) {
        if (error.name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(url);

      setCopied(true);

      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <article>

        {/* ARTICLE HEADER */}

        <section className="page-hero">
          <div className="site-wrap insights-detail-header">

            <Link
              to="/insights"
              className="insights-back-link"
            >
              <ArrowRight
                size={15}
                style={{ transform: 'rotate(180deg)' }}
              />
              Back to insights
            </Link>

            <p className="site-eyebrow">
              {articleItem.category}
            </p>

            <h1>
              {articleItem.title}
            </h1>

            <p className="site-lede">
              {articleItem.excerpt}
            </p>

            <div className="insights-detail-meta">
              <span>
                <CalendarDays size={15} />
                {fmtDate(articleItem.date)}
              </span>

              <span>
                <Clock3 size={15} />
                {readingTime(articleItem)} min read
              </span>
            </div>

            <button
              type="button"
              className="btn btn-ghost btn-sm"
              style={{ marginTop: 28 }}
              onClick={share}
            >
              {copied
                ? <Check size={16} />
                : <Share2 size={16} />
              }

              {copied ? 'Link copied' : 'Share article'}
            </button>

          </div>
        </section>

        {/* ARTICLE BODY */}

        <section
          className="site-section site-section--line"
          style={{ paddingTop: 42 }}
        >
          <div className="site-wrap insights-detail-body">

            <div className="prose">
              {articleItem.sections.map(([heading, paragraphs]) => (
                <Fragment key={heading}>
                  <h2>{heading}</h2>

                  {paragraphs.map((paragraph, index) => (
                    <p key={`${heading}-${index}`}>
                      {paragraph}
                    </p>
                  ))}
                </Fragment>
              ))}
            </div>

            {/* SHARE FOOTER */}

            <div className="insights-share-footer">
              <p className="site-eyebrow">
                Found this useful?
              </p>

              <p>
                Share this insight with someone building
                a better business system.
              </p>

              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={share}
              >
                <Share2 size={16} />
                {copied ? 'Link copied' : 'Share this insight'}
              </button>
            </div>

          </div>
        </section>

      </article>

      {/* RELATED ARTICLES */}

      {related.length > 0 && (
        <section className="site-section site-section--line">
          <div className="site-wrap">

            <div className="site-head">
              <p className="site-eyebrow">
                Continue exploring
              </p>

              <h2>Keep reading.</h2>

              <p>
                More perspectives on automation, technology
                and business growth.
              </p>
            </div>

            <div className="grid-2 insights-grid">
              {related.map((article, index) => (
                <Reveal
                  key={article.slug}
                  delay={index * 0.06}
                >
                  <Link
                    className="card insights-card"
                    to={`/insights/${article.slug}`}
                  >
                    <span className="cat">
                      {article.category}
                    </span>

                    <h3>
                      {article.title}
                    </h3>

                    <p className="insights-card-excerpt">
                      {article.excerpt}
                    </p>

                    <div className="insights-card-bottom">
                      <span className="insights-reading-time">
                        <Clock3 size={14} />
                        {readingTime(article)} min read
                      </span>

                      <span className="card-link">
                        Read article
                        <ArrowRight size={16} />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>

            <div className="insights-cta">
              <CtaBand />
            </div>

          </div>
        </section>
      )}
    </>
  );
}

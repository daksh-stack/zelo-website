import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, Bot, Check, Globe, Megaphone } from 'lucide-react';
import { CtaBand, FaqList, Reveal } from '../../components/site/SiteLayout';
import { usePageMeta } from '../../components/site/usePageMeta';
import { SERVICES } from '../../data/siteData';

const ICONS = { 'ai-automation': Bot, 'websites-apps': Globe, 'meta-ads': Megaphone };

export function Services() {
  usePageMeta(
    'Services — Zelo AI Automation, Websites & Meta Ads',
    'AI automation, websites & apps, and Megaphone/Facebook ad systems with automatic follow-up. Built around how your business works.',
    '/services',
  );
  return (
    <>
      <section className="page-hero">
        <div className="site-wrap">
          <p className="site-eyebrow">Services</p>
          <h1 style={{ maxWidth: 820 }}>Three systems. One engine for booked clients.</h1>
          <p className="site-lede">
            Each service stands on its own. Together they cover the full journey: attract the
            enquiry, capture it cleanly, reply in seconds, and follow up until it books.
          </p>
        </div>
      </section>
      <section className="site-section site-section--line" style={{ paddingTop: 24 }}>
        <div className="site-wrap">
          <div className="grid-3">
            {SERVICES.map((s, i) => {
              const Icon = ICONS[s.slug];
              return (
                <Reveal key={s.slug} delay={i * 0.07}>
                  <div className="card" style={{ height: '100%' }}>
                    <div className="card-num">{s.num}</div>
                    <span className="flow-icon" style={{ marginBottom: 16 }}><Icon size={19} /></span>
                    <h3>{s.name}</h3>
                    <p>{s.short}</p>
                    <div className="tag-row">
                      {s.capabilities.slice(0, 4).map((c) => <span className="tag" key={c}>{c}</span>)}
                    </div>
                    <Link className="card-link" to={`/services/${s.slug}`}>Explore service <ArrowRight size={16} /></Link>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <div style={{ marginTop: 56 }}>
            <CtaBand
              title="Not sure which piece you need first?"
              text="That is what the free call is for. We map your lead journey, find the biggest leak, and recommend the smallest build that fixes it."
            />
          </div>
        </div>
      </section>
    </>
  );
}

export function ServiceDetail() {
  const { slug } = useParams();
  const service = SERVICES.find((s) => s.slug === slug);
  usePageMeta(
    service ? `${service.name} — Zelo` : 'Service — Zelo',
    service ? service.short : 'Zelo services',
    `/services/${slug || ''}`,
  );
  if (!service) return <Navigate to="/404" replace />;
  const Icon = ICONS[service.slug];
  const related = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <>
      <section className="page-hero">
        <div className="site-wrap">
          <p className="site-eyebrow">Service {service.num}</p>
          <span className="flow-icon" style={{ width: 48, height: 48, marginBottom: 20 }}><Icon size={23} /></span>
          <h1 style={{ maxWidth: 820 }}>{service.name}</h1>
          <p className="site-lede">{service.short}</p>
          <div className="site-cta-row" style={{ marginTop: 30 }}>
            <Link className="btn btn-primary" to={`/contact?service=${service.slug}`}>
              Enquire about {service.name} <ArrowRight size={17} />
            </Link>
            <Link className="btn btn-ghost" to="/services">All services</Link>
          </div>
        </div>
      </section>

      <section className="site-section site-section--line" style={{ paddingTop: 24 }}>
        <div className="site-wrap two-col">
          <div>
            <h2>The problem</h2>
            <div className="prose" style={{ marginTop: 16 }}><p>{service.problem}</p></div>
            <h2 style={{ marginTop: 44 }}>Our approach</h2>
            <div className="prose" style={{ marginTop: 16 }}><p>{service.approach}</p></div>
            <h2 style={{ marginTop: 44 }}>Capabilities</h2>
            <div className="tag-row">
              {service.capabilities.map((c) => (
                <span className="tag" key={c} style={{ padding: '8px 15px', fontSize: '.9rem' }}>{c}</span>
              ))}
            </div>
          </div>
          <aside className="card sticky-card" aria-label="What you get">
            <h3>What you get</h3>
            <ul className="check-list">
              {service.deliverables.map((d) => (
                <li key={d}><Check size={18} /> {d}</li>
              ))}
            </ul>
            <Link className="btn btn-primary" style={{ marginTop: 26, justifyContent: 'center' }} to={`/contact?service=${service.slug}`}>
              Start with a free call
            </Link>
          </aside>
        </div>
      </section>

      <section className="site-section site-section--line">
        <div className="site-wrap">
          <div className="site-head">
            <p className="site-eyebrow">Process</p>
            <h2>How we deliver {service.name}</h2>
          </div>
          <div className="steps" style={{ gridTemplateColumns: undefined }}>
            {service.process.map(([title, text], i) => (
              <div className="step" key={title}>
                <div className="card-num">{String(i + 1).padStart(2, '0')}</div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
            <div className="step">
              <div className="card-num">→</div>
              <h3>Your next step</h3>
              <p>Tell us about your business and we will map the build with you.</p>
              <Link className="card-link" to={`/contact?service=${service.slug}`}>Enquire now <ArrowRight size={16} /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="site-section site-section--line">
        <div className="site-wrap">
          <div className="site-head">
            <p className="site-eyebrow">Questions</p>
            <h2>{service.name} FAQs</h2>
          </div>
          <FaqList items={service.faqs} />
        </div>
      </section>

      <section className="site-section site-section--line">
        <div className="site-wrap">
          <div className="site-head">
            <p className="site-eyebrow">Related services</p>
            <h2>Works even better together</h2>
          </div>
          <div className="grid-2">
            {related.map((s) => (
              <Link className="card" key={s.slug} to={`/services/${s.slug}`}>
                <div className="card-num">{s.num}</div>
                <h3>{s.name}</h3>
                <p>{s.short}</p>
                <span className="card-link">Explore <ArrowRight size={16} /></span>
              </Link>
            ))}
          </div>
          <div style={{ marginTop: 56 }}><CtaBand /></div>
        </div>
      </section>
    </>
  );
}

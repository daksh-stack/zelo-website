import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { usePageMeta } from '../components/usePageMeta';
import { CONTACT_EMAIL } from '../data/siteData';

const TIMES = ['10:00 AM', '11:30 AM', '02:00 PM', '03:30 PM', '05:00 PM'];
const REVENUE = ['Pre-revenue', '$1K - $10K / month', '$10K - $50K / month', '$50K - $200K / month', '$200K+ / month'];
const BOTTLENECKS = [
  'Slow lead qualification & manual follow-up (Need AI Agent)',
  'Outdated or missing platform (Need Custom Web/App)',
  'Leaky ad spend / high CPL (Need Meta Ads Engine)',
  'Full unified system (AI Agents + App + Meta Pipeline)',
  'Other custom requirement',
];
const SERVICE_MAP = {
  'ai-automation': BOTTLENECKS[0],
  'websites-apps': BOTTLENECKS[1],
  'meta-ads': BOTTLENECKS[2],
};

export function Contact() {
  usePageMeta('Book Your Free Growth Audit — ZeloAI', 'Book a free 30-minute strategy audit with ZeloAI.', '/contact');
  const [params] = useSearchParams();
  const days = useMemo(() => {
    const out = [];
    const d = new Date();
    while (out.length < 7) {
      d.setDate(d.getDate() + 1);
      if (d.getDay() !== 0) out.push(new Date(d));
    }
    return out;
  }, []);
  const [day, setDay] = useState(0);
  const [time, setTime] = useState(TIMES[1]);
  const [form, setForm] = useState({
    name: '', email: '', company: '', revenue: REVENUE[1],
    bottleneck: SERVICE_MAP[params.get('service')] || BOTTLENECKS[3], note: '', website: '',
  });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);
  const [copied, setCopied] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const selectedLabel = `${days[day].toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })} at ${time}`;
  const enquiryText = [
    `Free Growth Audit booking request`,
    `Slot: ${selectedLabel} (30 min video call)`,
    `Name: ${form.name}`,
    `Work email: ${form.email}`,
    form.company && `Company / Website: ${form.company}`,
    `Current monthly revenue: ${form.revenue}`,
    `Primary bottleneck: ${form.bottleneck}`,
    form.note && `Goal: ${form.note}`,
  ].filter(Boolean).join('\n');

  const submit = (e) => {
    e.preventDefault();
    if (form.website) return; // honeypot
    const errs = {};
    if (!form.name.trim()) errs.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Please enter a valid work email.';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setDone(true);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Free Growth Audit — ' + form.name)}&body=${encodeURIComponent(enquiryText)}`;
  };

  const copy = async () => {
    try { await navigator.clipboard.writeText(enquiryText); setCopied(true); }
    catch { setCopied(false); }
  };

  return (
    <>
      <section className="page-hero">
        <div className="site-wrap">
          <p className="site-eyebrow">30-Minute Free Strategy Audit</p>
          <h1>Book Your Free <span className="accent">Growth Audit</span></h1>
          <p className="site-lede">30 minutes. Zero fluff. We’ll audit your current systems and show you exactly where AI agents, a modern platform, and Meta ads can 3× your pipeline.</p>
        </div>
      </section>
      <section style={{ paddingBottom: 80 }}>
        <div className="site-wrap demo-grid">
          <form className="card" onSubmit={submit} noValidate>
            <h3 style={{ marginBottom: 6 }}>Step 1: Select Date &amp; Time Slot</h3>
            <p style={{ marginBottom: 18 }}>30 min video call</p>
            <div className="slot-days" role="radiogroup" aria-label="Select date">
              {days.map((d, i) => (
                <button type="button" key={d.toISOString()} className={`slot-day${day === i ? ' active' : ''}`}
                  onClick={() => setDay(i)} aria-checked={day === i} role="radio">
                  <small>{d.toLocaleDateString('en-US', { weekday: 'short' })}</small>{d.getDate()}
                </button>
              ))}
            </div>
            <div className="slot-times" role="radiogroup" aria-label="Select time">
              {TIMES.map((t) => (
                <button type="button" key={t} className={`slot-time${time === t ? ' active' : ''}`}
                  onClick={() => setTime(t)} aria-checked={time === t} role="radio">{t}</button>
              ))}
            </div>
            <p className="notice" style={{ marginBottom: 28 }}>Selected: <strong>{selectedLabel}</strong></p>

            <h3 style={{ marginBottom: 18 }}>Step 2: Quick Business Qualification</h3>
            <div className="field">
              <label htmlFor="name">Your Name *</label>
              <input id="name" value={form.name} onChange={set('name')} autoComplete="name" />
              {errors.name && <span className="err">{errors.name}</span>}
            </div>
            <div className="field">
              <label htmlFor="email">Work Email *</label>
              <input id="email" type="email" value={form.email} onChange={set('email')} autoComplete="email" />
              {errors.email && <span className="err">{errors.email}</span>}
            </div>
            <div className="field">
              <label htmlFor="company">Company / Website</label>
              <input id="company" value={form.company} onChange={set('company')} autoComplete="organization" />
            </div>
            <div className="field">
              <label htmlFor="revenue">Current Monthly Revenue</label>
              <select id="revenue" value={form.revenue} onChange={set('revenue')}>
                {REVENUE.map((r) => <option key={r}>{r}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="bottleneck">Primary Bottleneck to Solve</label>
              <select id="bottleneck" value={form.bottleneck} onChange={set('bottleneck')}>
                {BOTTLENECKS.map((b) => <option key={b}>{b}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="note">Brief Note on Your Goal (Optional)</label>
              <textarea id="note" rows="3" value={form.note} onChange={set('note')} />
            </div>
            <input type="text" value={form.website} onChange={set('website')} tabIndex="-1" autoComplete="off"
              aria-hidden="true" style={{ position: 'absolute', left: '-9999px', opacity: 0 }} />
            <button className="btn btn-primary" type="submit" style={{ width: '100%', justifyContent: 'center' }}>
              Confirm &amp; Book Free Audit ↗
            </button>
            <p style={{ color: 'var(--muted-2)', fontSize: '.88rem', textAlign: 'center', marginTop: 14 }}>
              No sales pressure. Your email app will open with the booking details prefilled — just press send.
            </p>
            {done && (
              <div className="success-box" role="status">
                <strong>Almost done.</strong> We opened your email app with your audit request for {selectedLabel}.
                If it didn’t open, copy the details and email <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: 'var(--orange-hover)', fontWeight: 600 }}>{CONTACT_EMAIL}</a>.
                <div style={{ marginTop: 12 }}>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={copy}>{copied ? 'Copied ✓' : 'Copy enquiry'}</button>
                </div>
              </div>
            )}
          </form>

          <div style={{ display: 'grid', gap: 22 }}>
            <article className="card">
              <h3 style={{ fontSize: '1.5rem', marginBottom: 20 }}>What Happens On The Call</h3>
              {[
                ['01', 'Bottleneck Mapping (15 Mins)', 'We analyze your current lead flow, manual response delays, and ad efficiency.'],
                ['02', 'Custom System Architecture (10 Mins)', 'Live walkthrough of the exact AI agent setup and high-converting app structure for your business.'],
                ['03', 'Action Plan & ROI Projection (5 Mins)', 'No pressure or sales pitch—you leave with a clear roadmap whether we partner or not.'],
              ].map(([n, t, d]) => (
                <div key={n} style={{ display: 'flex', gap: 18, padding: '16px 0', borderTop: '1px solid var(--border-2)' }}>
                  <span className="card-num" style={{ margin: 0 }}>{n}</span>
                  <div><strong>{t}</strong><p>{d}</p></div>
                </div>
              ))}
            </article>
            <article className="card">
              <p className="cat">Direct Channel</p>
              <h3 style={{ marginTop: 8 }}>2h Response Time</h3>
              <p>Prefer async or email conversation? Reach out directly at:</p>
              <p style={{ marginTop: 10 }}><a href={`mailto:${CONTACT_EMAIL}`} style={{ color: 'var(--orange-hover)', fontWeight: 700, fontSize: '1.1rem' }}>{CONTACT_EMAIL}</a></p>
            </article>
            <div className="stats" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>
              <div className="stat"><b>50+</b><span>Builds</span></div>
              <div className="stat"><b>3.4×</b><span>Avg ROAS</span></div>
              <div className="stat"><b>7 Days</b><span>To Live</span></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

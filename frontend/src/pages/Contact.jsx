import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Calendar, Check, Copy, Mail } from 'lucide-react';
import { usePageMeta } from '../components/usePageMeta';
import { CONTACT_EMAIL } from '../data/siteData';
import './Contact.css';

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
  usePageMeta('Request Your Free Growth Audit — ZeloAI', 'Request a free 30-minute strategy audit with ZeloAI by email.', '/contact');
  const [params] = useSearchParams();
  const days = useMemo(() => {
    const out = [];
    const d = new Date();
    while (out.length < 6) {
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
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState('');
  const [copied, setCopied] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const selectedLabel = `${days[day].toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })} at ${time}`;
  const enquiryText = [
    'Free Growth Audit request',
    `Preferred slot: ${selectedLabel} (30 min video call) — please confirm by email`,
    `Name: ${form.name}`,
    `Work email: ${form.email}`,
    form.company && `Company / Website: ${form.company}`,
    `Current monthly revenue: ${form.revenue}`,
    `Primary bottleneck: ${form.bottleneck}`,
    form.note && `Goal: ${form.note}`,
  ].filter(Boolean).join('\n');

  const validate = () => {
    if (form.website) return false; // honeypot
    const errs = {};
    if (!form.name.trim()) errs.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Please enter a valid work email.';
    setErrors(errs);
    return !Object.keys(errs).length;
  };

  const submit = (e) => {
    e.preventDefault();
    if (busy || !validate()) return;
    setBusy('email');
    setNotice('Your email app should open — press Send there to deliver your request. Nothing is sent from this page, and your preferred slot is not a confirmed booking yet.');
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Free Growth Audit request — ${form.name}`)}&body=${encodeURIComponent(enquiryText)}`;
    setTimeout(() => setBusy(''), 1200);
  };

  const copy = async () => {
    if (busy || !validate()) return;
    setBusy('copy');
    try {
      await navigator.clipboard.writeText(enquiryText);
      setCopied(true);
      setNotice(`Enquiry copied. Paste it into an email to ${CONTACT_EMAIL} and send it — nothing has been sent yet.`);
    } catch {
      setCopied(false);
      setNotice(`Copy was blocked by your browser. Please email ${CONTACT_EMAIL} directly with your preferred slot and details.`);
    }
    setTimeout(() => setBusy(''), 600);
  };

  return (
    <>
      <section className="page-hero contact-hero">
        <div className="site-wrap">
          <p className="site-eyebrow">30-Minute Free Strategy Audit</p>
          <h1>Request Your Free <span className="accent">Growth Audit</span></h1>
          <p className="site-lede">
            30 minutes. Zero fluff. We’ll audit your current systems and show you where AI agents,
            a modern platform, and Meta ads can grow your pipeline.
          </p>
        </div>
      </section>

      <section className="contact-section">
        <div className="site-wrap contact-grid">
          <form className="contact-form-card" onSubmit={submit} noValidate>
            <div className="contact-step-head">
              <span className="contact-step-badge">01</span>
              <div>
                <h2>Pick a Preferred Date &amp; Time</h2>
                <p>30 min video call. We’ll confirm your slot by email once you send the request.</p>
              </div>
            </div>

            <div className="contact-days" role="radiogroup" aria-label="Select date">
              {days.map((d, i) => (
                <button
                  type="button"
                  key={d.toISOString()}
                  className={`contact-day${day === i ? ' active' : ''}`}
                  onClick={() => setDay(i)}
                  aria-checked={day === i}
                  role="radio"
                >
                  <small>{d.toLocaleDateString('en-US', { weekday: 'short' })}</small>
                  <span>{d.getDate()}</span>
                </button>
              ))}
            </div>

            <div className="contact-times" role="radiogroup" aria-label="Select time">
              {TIMES.map((t) => (
                <button
                  type="button"
                  key={t}
                  className={`contact-time${time === t ? ' active' : ''}`}
                  onClick={() => setTime(t)}
                  aria-checked={time === t}
                  role="radio"
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="contact-slot-summary">
              <Calendar size={17} aria-hidden="true" />
              <span>
                Preferred slot: <strong>{selectedLabel}</strong> (to be confirmed)
              </span>
            </div>

            <hr className="contact-divider" />

            <div className="contact-step-head">
              <span className="contact-step-badge">02</span>
              <div>
                <h2>Quick Business Qualification</h2>
                <p>Helps us prepare a tailored walkthrough before we meet.</p>
              </div>
            </div>

            <div className="contact-field-row">
              <div className="field">
                <label htmlFor="name">Your Name *</label>
                <input id="name" value={form.name} onChange={set('name')} autoComplete="name" placeholder="Aarav Mehta" />
                {errors.name && <span className="err">{errors.name}</span>}
              </div>
              <div className="field">
                <label htmlFor="email">Work Email *</label>
                <input id="email" type="email" value={form.email} onChange={set('email')} autoComplete="email" placeholder="aarav@company.com" />
                {errors.email && <span className="err">{errors.email}</span>}
              </div>
            </div>

            <div className="contact-field-row">
              <div className="field">
                <label htmlFor="company">Company / Website</label>
                <input id="company" value={form.company} onChange={set('company')} autoComplete="organization" placeholder="company.com" />
              </div>
              <div className="field">
                <label htmlFor="revenue">Current Monthly Revenue</label>
                <select id="revenue" value={form.revenue} onChange={set('revenue')}>
                  {REVENUE.map((r) => <option key={r}>{r}</option>)}
                </select>
              </div>
            </div>

            <div className="field">
              <label htmlFor="bottleneck">Primary Bottleneck to Solve</label>
              <select id="bottleneck" value={form.bottleneck} onChange={set('bottleneck')}>
                {BOTTLENECKS.map((b) => <option key={b}>{b}</option>)}
              </select>
            </div>

            <div className="field">
              <label htmlFor="note">Brief Note on Your Goal (Optional)</label>
              <textarea
                id="note"
                rows="3"
                value={form.note}
                onChange={set('note')}
                placeholder="Tell us what you want to automate or improve…"
              />
            </div>

            <input
              type="text"
              value={form.website}
              onChange={set('website')}
              tabIndex="-1"
              autoComplete="off"
              aria-hidden="true"
              style={{ position: 'absolute', left: '-9999px', opacity: 0 }}
            />

            <div className="contact-actions">
              <button className="btn btn-primary" type="submit" disabled={!!busy} aria-busy={busy === 'email'}>
                {busy === 'email' ? 'Opening email app…' : 'Open email app to send ↗'}
              </button>
              <button className="btn btn-ghost" type="button" onClick={copy} disabled={!!busy} aria-busy={busy === 'copy'}>
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {busy === 'copy' ? 'Copying…' : copied ? 'Copied' : 'Copy enquiry'}
              </button>
            </div>

            <p className="contact-disclaimer">
              This page does not store or send your enquiry directly. Your email app will open prefilled
              to {CONTACT_EMAIL} — press Send there to deliver it.
            </p>

            {notice && (
              <div className="notice-box" role="status">{notice}</div>
            )}
          </form>

          <aside className="contact-sidebar">
            <article className="contact-side-card">
              <h3>What Happens On The Call</h3>
              <div className="contact-agenda">
                {[
                  ['01', 'Bottleneck Mapping (15 Mins)', 'We analyze your current lead flow, manual response delays, and ad efficiency.'],
                  ['02', 'Custom System Architecture (10 Mins)', 'Walkthrough of the exact AI agent setup and platform structure for your business.'],
                  ['03', 'Action Plan & Next Steps (5 Mins)', 'No pressure or sales pitch — you leave with a clear roadmap whether we partner or not.'],
                ].map(([n, t, d]) => (
                  <div className="contact-agenda-item" key={n}>
                    <span className="contact-agenda-num">{n}</span>
                    <div>
                      <strong>{t}</strong>
                      <p>{d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </article>

            <article className="contact-side-card">
              <p className="cat">Direct Channel</p>
              <h3 style={{ marginTop: 8, marginBottom: 8 }}>Email Us Directly</h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.93rem' }}>
                Prefer async conversation? Reach out directly and we’ll reply by email:
              </p>
              <a href={`mailto:${CONTACT_EMAIL}`} className="contact-email-link">
                <Mail size={17} aria-hidden="true" />
                <span>{CONTACT_EMAIL}</span>
              </a>
            </article>

            <div className="contact-stats">
              <div className="contact-stat"><b>50+</b><span>Builds</span></div>
              <div className="contact-stat"><b>3.4×</b><span>Avg ROAS</span></div>
              <div className="contact-stat"><b>7 Days</b><span>To Live</span></div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

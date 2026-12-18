import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CalendarCheck, Check, Copy, Send } from 'lucide-react';
import { usePageMeta } from '../components/usePageMeta';

const SERVICE_OPTIONS = [
  ['ai-automation', 'AI Automation'],
  ['websites-apps', 'Websites & Apps'],
  ['meta-ads', 'Instagram & Facebook Ads'],
  ['other', 'Something else / not sure yet'],
];
const BUDGET_OPTIONS = [
  ['', 'Prefer not to say'],
  ['under-50k', 'Under ₹50,000'],
  ['50k-1l', '₹50,000 – ₹1,00,000'],
  ['1l-3l', '₹1,00,000 – ₹3,00,000'],
  ['over-3l', 'Over ₹3,00,000'],
  ['not-sure', 'Not sure yet'],
];

export function Contact() {
  usePageMeta(
    'Contact Zelo — Book a Free 30-Minute Call',
    'Tell us how your business handles enquiries today and book a free 30-minute call with Zelo.',
    '/contact',
  );
  const [params] = useSearchParams();
  const preselected = SERVICE_OPTIONS.some(([v]) => v === params.get('service'))
    ? params.get('service')
    : 'ai-automation';

  const [form, setForm] = useState({
    name: '', email: '', company: '', service: preselected, budget: '', message: '',
    consent: false, website: '',
  });
  const [errors, setErrors] = useState({});
  const [state, setState] = useState('idle'); // idle | ready | copied
  const [serverMessage, setServerMessage] = useState('');

  const update = (field) => (e) => {
    const value = field === 'consent' ? e.target.checked : e.target.value;
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((err) => ({ ...err, [field]: undefined }));
  };

  const validate = () => {
    const err = {};
    if (form.name.trim().length < 2) err.name = 'Please enter your name.';
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email.trim())) err.email = 'Please enter a valid email address.';
    if (form.message.trim().length < 10) err.message = 'Tell us a little about what you need (at least 10 characters).';
    if (!form.consent) err.consent = 'Please confirm we may reply to your enquiry.';
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const enquiryText = () => {
    const serviceLabel = SERVICE_OPTIONS.find(([v]) => v === form.service)?.[1] || form.service;
    const budgetLabel = BUDGET_OPTIONS.find(([v]) => v === form.budget)?.[1];
    return [
      'Hi Zelo, I would like to discuss a project.',
      '',
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      form.company.trim() ? `Company: ${form.company.trim()}` : null,
      `Interested in: ${serviceLabel}`,
      form.budget ? `Budget range: ${budgetLabel}` : null,
      '',
      form.message.trim(),
    ].filter(Boolean).join('\n');
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (form.website) return; // honeypot tripped
    if (!validate()) return;
    // Frontend-only for now: no server receives this yet. We prepare the
    // enquiry so the visitor can copy and send it via WhatsApp or email.
    setState('ready');
    setServerMessage(
      'Online submission is coming soon — your enquiry has NOT been sent yet. Copy it below and paste it into WhatsApp or email to reach us today.',
    );
  };

  const copyEnquiry = async () => {
    try {
      await navigator.clipboard.writeText(enquiryText());
      setState('copied');
      setServerMessage('Copied. Paste it into WhatsApp or an email and send it to Zelo — we will reply to the email address in your message.');
    } catch {
      setState('ready');
      setServerMessage('Copying was blocked by your browser. Select the enquiry text below and copy it manually.');
    }
  };

  return (
    <>
      <section className="page-hero">
        <div className="site-wrap">
          <p className="site-eyebrow">Contact</p>
          <h1 style={{ maxWidth: 820 }}>Let’s look at where your leads are leaking.</h1>
          <p className="site-lede">
            Tell us how enquiries reach you today and what happens next. Online submission is
            coming soon — for now the form prepares your enquiry to copy into WhatsApp or email.
          </p>
        </div>
      </section>

      <section className="site-section site-section--line" style={{ paddingTop: 24 }}>
        <div className="site-wrap two-col">
          <div>
            <div className="card">
              <span className="flow-icon" style={{ marginBottom: 16 }}><CalendarCheck size={19} /></span>
              <h3>What happens next</h3>
              <ul className="check-list">
                {[
                  'We read your enquiry and reply by email.',
                  'On the call, we map your current lead journey together.',
                  'You get a clear recommendation: what to build first, scope and timeline.',
                  'If we are not the right fit, we will say so plainly.',
                ].map((t) => <li key={t}><Check size={18} /> {t}</li>)}
              </ul>
            </div>
          </div>

          <form className="card" onSubmit={onSubmit} noValidate aria-label="Enquiry form">
            <h2 style={{ fontSize: '1.4rem', marginBottom: 24 }}>Send an enquiry</h2>

            {(state === 'ready' || state === 'copied') && (
              <div className="form-alert form-alert--ok" role="status" style={{ marginBottom: 20 }}>
                {serverMessage}
                <textarea
                  readOnly
                  rows={8}
                  value={enquiryText()}
                  aria-label="Your enquiry text, ready to copy"
                  style={{ width: '100%', marginTop: 14, fontFamily: 'var(--font-mono)', fontSize: '.85rem' }}
                  onFocus={(e) => e.target.select()}
                />
                <button type="button" className="btn btn-primary" style={{ marginTop: 12 }} onClick={copyEnquiry}>
                  <Copy size={16} /> {state === 'copied' ? 'Copied — copy again' : 'Copy enquiry'}
                </button>
              </div>
            )}

            <div className="form-grid">
              <div className="field">
                <label htmlFor="name">Your name</label>
                <input id="name" name="name" autoComplete="name" value={form.name} onChange={update('name')} aria-invalid={!!errors.name} />
                {errors.name && <span className="err">{errors.name}</span>}
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={update('email')} aria-invalid={!!errors.email} />
                {errors.email && <span className="err">{errors.email}</span>}
              </div>
              <div className="field">
                <label htmlFor="company">Company <span>(optional)</span></label>
                <input id="company" name="company" autoComplete="organization" value={form.company} onChange={update('company')} />
              </div>
              <div className="field">
                <label htmlFor="service">I’m interested in</label>
                <select id="service" name="service" value={form.service} onChange={update('service')}>
                  {SERVICE_OPTIONS.map(([v, label]) => <option key={v} value={v}>{label}</option>)}
                </select>
              </div>
              <div className="field full">
                <label htmlFor="budget">Budget range <span>(optional)</span></label>
                <select id="budget" name="budget" value={form.budget} onChange={update('budget')}>
                  {BUDGET_OPTIONS.map(([v, label]) => <option key={label} value={v}>{label}</option>)}
                </select>
              </div>
              <div className="field full">
                <label htmlFor="message">What are you trying to fix or build?</label>
                <textarea
                  id="message" name="message" rows={6} value={form.message}
                  onChange={update('message')} aria-invalid={!!errors.message}
                  placeholder="e.g. We get enquiries from Instagram ads but replies take hours and most leads go cold…"
                />
                {errors.message && <span className="err">{errors.message}</span>}
              </div>
              {/* Honeypot: hidden from people, catches simple bots */}
              <div className="honeypot" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input id="website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={update('website')} />
              </div>
              <div className="field full">
                <label className="consent">
                  <input type="checkbox" checked={form.consent} onChange={update('consent')} />
                  <span>
                    I agree that Zelo may use these details to reply to my enquiry, as described in
                    the <Link to="/privacy" style={{ color: 'var(--accent)' }}>Privacy Policy</Link>.
                  </span>
                </label>
                {errors.consent && <span className="err">{errors.consent}</span>}
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{ marginTop: 26, width: '100%', justifyContent: 'center' }}
              
            >
              <>Prepare my enquiry <Send size={16} /></>
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

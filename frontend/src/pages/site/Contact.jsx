import { useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CalendarCheck, Check, Send } from 'lucide-react';
import { } from '../../components/site/SiteLayout';
import { usePageMeta } from '../../components/site/usePageMeta';
import { apiClient } from '../../api/client';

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
    'Tell us how your business handles enquiries today. Book a free 30-minute call or send an enquiry and we will reply by email.',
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
  const [state, setState] = useState('idle'); // idle | sending | success | error
  const [serverMessage, setServerMessage] = useState('');
  const submitting = useRef(false);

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

  const onSubmit = async (e) => {
    e.preventDefault();
    if (submitting.current) return; // duplicate-submit guard
    if (!validate()) return;
    submitting.current = true;
    setState('sending');
    setServerMessage('');
    try {
      const { data } = await apiClient.post('/enquiries', {
        name: form.name.trim(),
        email: form.email.trim(),
        company: form.company.trim() || null,
        service: form.service,
        budget: form.budget || null,
        message: form.message.trim(),
        consent: form.consent,
        website: form.website || null,
      });
      setState('success');
      setServerMessage(data?.message || 'Thank you. Your enquiry has been received.');
      setForm({ name: '', email: '', company: '', service: preselected, budget: '', message: '', consent: false, website: '' });
    } catch (error) {
      setState('error');
      const status = error?.response?.status;
      const detail = error?.response?.data?.detail;
      if (status === 409 && typeof detail === 'string') {
        setServerMessage(detail);
      } else if (status === 429 && typeof detail === 'string') {
        setServerMessage(detail);
      } else if (!error?.response) {
        setServerMessage(
          'We could not reach our server just now, so your enquiry has NOT been recorded. Please check your connection and try again in a few minutes.',
        );
      } else {
        setServerMessage('Something went wrong and your enquiry was not recorded. Please review the form and try again.');
      }
    } finally {
      submitting.current = false;
    }
  };

  return (
    <>
      <section className="page-hero">
        <div className="site-wrap">
          <p className="site-eyebrow">Contact</p>
          <h1 style={{ maxWidth: 820 }}>Let’s look at where your leads are leaking.</h1>
          <p className="site-lede">
            Book a free 30-minute call or send an enquiry below. Tell us how enquiries reach you
            today and what happens next — we will reply by email with honest next steps.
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
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.65, marginTop: 24 }}>
              Already use the Zelo learning platform?{' '}
              <Link to="/login" style={{ color: 'var(--accent)', fontWeight: 650 }}>Sign in here</Link>.
            </p>
          </div>

          <form className="card" onSubmit={onSubmit} noValidate aria-label="Enquiry form">
            <h2 style={{ fontSize: '1.4rem', marginBottom: 24 }}>Send an enquiry</h2>

            {state === 'success' && (
              <div className="form-alert form-alert--ok" role="status" style={{ marginBottom: 20 }}>
                <strong>Enquiry received.</strong> {serverMessage} We will reply to your email.
              </div>
            )}
            {state === 'error' && (
              <div className="form-alert form-alert--err" role="alert" style={{ marginBottom: 20 }}>
                {serverMessage}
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
              disabled={state === 'sending'}
            >
              {state === 'sending' ? 'Sending…' : <>Send enquiry <Send size={16} /></>}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

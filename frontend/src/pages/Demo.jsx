import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../components/usePageMeta';

const SCRIPT = {
  start: {
    agent: 'Hey! I’m ZeloAI’s autonomous qualification agent. I qualify incoming Meta leads in under 4 seconds, answer complex product questions, and book calendar invites 24/7. What’s your biggest business bottleneck right now?',
    options: [
      ['I need more qualified leads', 'leads'],
      ['I want a high-converting web or mobile app', 'app'],
      ['Our Meta ads have high CPL', 'cpl'],
      ['How fast can you deploy?', 'speed'],
    ],
  },
  leads: {
    agent: 'Got it. Most lead problems are follow-up problems: replies take hours, so buyers go cold. Our agent replies in seconds, qualifies against your criteria, and books straight into your calendar. What’s your current monthly ad spend?',
    options: [['Around $5K/mo', 'qualify'], ['Under $1K/mo', 'small'], ['Over $20K/mo', 'qualify']],
  },
  app: {
    agent: 'Perfect. We build conversion-engineered websites and apps wired directly into instant follow-up — so the traffic you already get turns into booked calls. Do you have an existing site, or starting fresh?',
    options: [['We have a site that underperforms', 'qualify'], ['Starting from scratch', 'qualify']],
  },
  cpl: {
    agent: 'High CPL is usually a funnel problem, not just an ad problem. We restructure creatives, add high-intent landing/quiz funnels, and connect instant WhatsApp follow-up so fewer leads are wasted. What is your CPL today?',
    options: [['Around $18–22 per lead', 'qualify'], ['Not sure — that’s the problem', 'qualify']],
  },
  speed: {
    agent: 'Fast. A focused lead-response agent typically goes live in days, not months — audit, blueprint, sprint build, then scale. Want me to reserve your free growth audit slot?',
    options: [['Yes, request my free audit', 'book'], ['Tell me about pricing first', 'pricing']],
  },
  small: {
    agent: 'No problem — that’s exactly when instant follow-up matters most, because every lead counts. A lean agent + landing page setup is the right starting point. Shall we set up your free audit request?',
    options: [['Yes, request my free audit', 'book'], ['What would it cost?', 'pricing']],
  },
  qualify: {
    agent: 'Perfect — you qualify for our instant audit. You can request a free 30-minute audit slot: zero fluff, with a senior system architect. Pick a preferred time on the next page and we’ll confirm by email.',
    options: [['Request my free audit', 'book'], ['How fast can you deploy?', 'speed']],
  },
  pricing: {
    agent: 'Pricing depends on scope — a single agent is very different from a full ads + app engine. The free audit gives you an exact blueprint and quote before you commit to anything. Shall we set up the request?',
    options: [['Yes, request my free audit', 'book']],
  },
  book: {
    agent: 'Head to the audit request page to pick a preferred date and time, then send the prefilled email — we’ll confirm by email. (This demo doesn’t book anything.)',
    options: [],
  },
};

const fmt = (n) => Math.round(n).toLocaleString('en-US');

export function Demo() {
  usePageMeta('Live Demo — ZeloAI', 'Test drive the ZeloAI qualification agent simulation and ROI calculator.', '/demo');
  const [step, setStep] = useState('start');
  const [history, setHistory] = useState([]);
  const [spend, setSpend] = useState(6000);
  const [cpl, setCpl] = useState(22);
  const [hours, setHours] = useState(25);

  const choose = (label, next) => {
    setHistory((h) => [...h, { from: 'user', text: label }, { from: 'agent', text: SCRIPT[next].agent }]);
    setStep(next);
  };
  const reset = () => { setHistory([]); setStep('start'); };

  const roi = useMemo(() => {
    const newCpl = cpl * 0.38;
    const leadsNow = spend / cpl;
    const leadsNew = spend / newCpl;
    const reclaimed = Math.round(hours * 0.84);
    const annual = (leadsNew - leadsNow) * 12 * 140 + reclaimed * 52 * 25;
    return { newCpl, leadsNew, extra: leadsNew - leadsNow, reclaimed, annual };
  }, [spend, cpl, hours]);

  return (
    <>
      <section className="page-hero">
        <div className="site-wrap">
          <p className="site-eyebrow">Interactive Sandbox</p>
          <h1>Experience Autonomous<br /><span className="accent">Systems in Real Time</span></h1>
          <p className="site-lede">Test drive our conversational AI sales agent, or calculate exactly how much manual time and ad budget you could save. This is a front-end simulation of the real system.</p>
        </div>
      </section>
      <section style={{ paddingBottom: 80 }}>
        <div className="site-wrap demo-grid">
          <div className="mock">
            <div className="mock-head" style={{ justifyContent: 'space-between' }}>
              <span style={{ display: 'flex', gap: 9, alignItems: 'center' }}><span className="live-dot" /> ZeloAI Qualification Agent</span>
              <button className="btn btn-ghost btn-sm" onClick={reset}>↻ Reset</button>
            </div>
            <p style={{ color: 'var(--muted-2)', fontSize: '.86rem', marginBottom: 16 }}>Response Latency: 4.2s • Simulated live session</p>
            <div className="chat-box" aria-live="polite">
              <div className="bubble agent">{SCRIPT.start.agent}</div>
              {history.map((m, i) => <div key={i} className={`bubble ${m.from}`}>{m.text}</div>)}
            </div>
            {SCRIPT[step].options.length > 0 ? (
              <>
                <p style={{ fontWeight: 600, marginTop: 8 }}>Select a prospect response to simulate:</p>
                <div className="chat-options">
                  {SCRIPT[step].options.map(([label, next]) => (
                    <button key={label} onClick={() => choose(label, next)}>{label}</button>
                  ))}
                </div>
              </>
            ) : (
              <div style={{ marginTop: 16 }}>
                <Link className="btn btn-primary" to="/contact">Book Your Free Audit →</Link>
              </div>
            )}
          </div>

          <div className="card">
            <p className="site-eyebrow">Hard Numbers</p>
            <h3 style={{ fontSize: '1.7rem', marginBottom: 8 }}>Calculate Your Custom ROI</h3>
            <p style={{ marginBottom: 28 }}>Adjust the levers to mirror your company’s current ad spend and manual follow-up hours.</p>
            <div className="slider-row">
              <label>Monthly Meta Ad Spend <output>${fmt(spend)}</output></label>
              <input type="range" min="1000" max="30000" step="500" value={spend} onChange={(e) => setSpend(+e.target.value)} aria-label="Monthly Meta Ad Spend" />
              <div className="slider-scale"><span>$1,000/mo</span><span>$30,000/mo</span></div>
            </div>
            <div className="slider-row">
              <label>Current Cost Per Lead (CPL) <output>${cpl}</output></label>
              <input type="range" min="5" max="60" step="1" value={cpl} onChange={(e) => setCpl(+e.target.value)} aria-label="Current Cost Per Lead" />
              <div className="slider-scale"><span>$5/lead</span><span>$60/lead</span></div>
            </div>
            <div className="slider-row">
              <label>Weekly Hours Lost to Follow-Up <output>{hours} hrs/wk</output></label>
              <input type="range" min="5" max="50" step="1" value={hours} onChange={(e) => setHours(+e.target.value)} aria-label="Weekly Hours Lost to Follow-Up" />
              <div className="slider-scale"><span>5 hrs</span><span>50 hrs</span></div>
            </div>
            <div className="roi-out">
              <p style={{ fontWeight: 700, marginBottom: 8 }}>Projected Impact With ZeloAI</p>
              <div className="row"><span>Projected New CPL</span><strong>${roi.newCpl.toFixed(2)}</strong></div>
              <div className="row"><span>Monthly Qualified Leads</span><strong>{fmt(roi.leadsNew)} (+{fmt(roi.extra)})</strong></div>
              <div className="row"><span>Hours Reclaimed</span><strong>{roi.reclaimed} hrs/wk</strong></div>
              <div className="row"><span>Estimated Annual Revenue Unlock</span><span className="roi-total">+${fmt(roi.annual)}</span></div>
            </div>
            <p style={{ color: 'var(--muted-2)', fontSize: '.85rem', margin: '14px 0 20px' }}>Illustrative projection based on typical funnel and follow-up improvements — your audit produces exact numbers for your business.</p>
            <Link className="btn btn-primary" to="/contact" style={{ width: '100%', justifyContent: 'center' }}>Claim This ROI Growth Audit →</Link>
          </div>
        </div>
      </section>
      <section className="site-section" style={{ paddingTop: 0 }}>
        <div className="site-wrap">
          <div className="cta-band">
            <h2>Ready to Deploy These Systems in Your Business?</h2>
            <p>We engineer custom workflows, full-stack web applications, and Meta ad engines that deliver measurable ROI within days.</p>
            <Link className="btn btn-primary" to="/contact">Book Your Growth Audit Now ↗</Link>
          </div>
        </div>
      </section>
    </>
  );
}

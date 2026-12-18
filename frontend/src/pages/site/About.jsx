import { Check } from 'lucide-react';
import { CtaBand, Reveal } from '../../components/site/SiteLayout';
import { usePageMeta } from '../../components/site/usePageMeta';
import { APPROACH } from '../../data/siteData';

const VALUES = [
  ['Built around you', 'Systems designed for your process, not generic tools you must bend to fit.'],
  ['Honest by default', 'No invented results, no guaranteed miracles. We show our work and say what we cannot do.'],
  ['Speed where it matters', 'The first reply decides who wins the customer. We engineer for seconds, not hours.'],
  ['Humans where they matter', 'Automation handles repetition; your team handles judgement, relationships and closing.'],
  ['Maintainable engineering', 'Clean architecture and documented systems your business can rely on and extend.'],
  ['Continuous improvement', 'Launch is the start. We review real conversations and keep tightening the system.'],
];

export function About() {
  usePageMeta(
    'About Zelo — AI Agents, Apps & Ad Engines',
    'Zelo builds custom AI agents, websites, apps and Meta lead systems around how your business already works.',
    '/about',
  );
  return (
    <>
      <section className="page-hero">
        <div className="site-wrap">
          <p className="site-eyebrow">About Zelo</p>
          <h1 style={{ maxWidth: 820 }}>A technology partner for businesses that run on enquiries.</h1>
          <p className="site-lede">
            Zelo builds AI agents, web apps and Meta ad engines that turn clicks into booked
            clients. Our philosophy is simple: your business should not lose customers to slow
            replies, forgotten follow-ups, or tools that do not fit how you work.
          </p>
        </div>
      </section>

      <section className="site-section site-section--line" style={{ paddingTop: 24 }}>
        <div className="site-wrap two-col">
          <Reveal>
            <h2>Why we exist</h2>
          </Reveal>
          <div className="prose">
            <p>
              Most businesses we meet do not have a demand problem. They have a response problem.
              Enquiries arrive while the team is busy; follow-ups depend on memory; leads scatter
              across inboxes, chats and spreadsheets. The customer, meanwhile, simply talks to
              whoever replies first.
            </p>
            <p>
              We close that gap with systems: an agent that replies in seconds and books the
              meeting, a website that explains the offer and captures the enquiry cleanly, and ad
              campaigns whose follow-up is automatic. Each piece is useful alone; together they
              are an engine.
            </p>
            <p>
              We also build and run our own learning platform — roadmaps, daily tasks, streaks and
              exam-rescue tools — which keeps our engineering honest: we ship, operate and improve
              real software, not just slideware.
            </p>
          </div>
        </div>
      </section>

      <section className="site-section site-section--line">
        <div className="site-wrap">
          <div className="site-head">
            <p className="site-eyebrow">How we operate</p>
            <h2>Principles we build by</h2>
          </div>
          <div className="grid-3">
            {VALUES.map(([title, text]) => (
              <div className="card" key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section site-section--line">
        <div className="site-wrap">
          <div className="site-head">
            <p className="site-eyebrow">Working with us</p>
            <h2>A clear process, no black box</h2>
            <p>You always know what is being built, why, and what happens next.</p>
          </div>
          <div className="steps">
            {APPROACH.map(([title, text], i) => (
              <div className="step" key={title}>
                <div className="card-num">{String(i + 1).padStart(2, '0')}</div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
          <ul className="check-list" style={{ marginTop: 36, maxWidth: 720 }}>
            {[
              'Discovery first: we map your current lead journey before proposing anything.',
              'Scope and timeline agreed before you commit — no open-ended surprises.',
              'Handover rules and guardrails designed with you, not hidden in a prompt.',
              'Every automated action logged and reviewable.',
            ].map((t) => (
              <li key={t}><Check size={18} /> {t}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="site-section site-section--line">
        <div className="site-wrap"><CtaBand /></div>
      </section>
    </>
  );
}

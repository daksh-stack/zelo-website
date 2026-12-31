import { ArrowUpRight, Check } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { CtaBand } from '../components/SiteLayout';
import { HumanSystemsExperience } from '../components/HumanSystemsExperience';
import { TeamSection } from '../components/TeamSection';
import { usePageMeta } from '../components/usePageMeta';
import { APPROACH } from '../data/siteData';
import './About.css';

const VALUES = [
  ['Built around you', 'Systems designed for your process, not generic tools you must bend to fit.'],
  ['Honest by default', 'No invented results, no guaranteed miracles. We show our work and say what we cannot do.'],
  ['Speed where it matters', 'The first reply decides who wins the customer. We engineer for seconds, not hours.'],
  ['Humans where they matter', 'Automation handles repetition; your team handles judgement, relationships and closing.'],
  ['Maintainable engineering', 'Clean architecture and documented systems your business can rely on and extend.'],
  ['Continuous improvement', 'Launch is the start. We review real conversations and keep tightening the system.'],
];

const OUTCOMES = [
  'More opportunities captured.',
  'Less repetitive manual work.',
  'Faster business operations.',
  'Better-connected systems.',
  'Greater capacity to grow.',
];

const GUARDRAILS = [
  'Discovery first: we map your current lead journey before proposing anything.',
  'Scope and timeline agreed before you commit — no open-ended surprises.',
  'Handover rules and guardrails designed with you, not hidden in a prompt.',
  'Every automated action logged and reviewable.',
];

const CARD_VARIANTS = [
  { opacity: 0, y: 46, scale: 0.96 },
  { opacity: 0, x: -52, rotateY: 10, scale: 0.95 },
  { opacity: 0, x: 52, rotateY: -10, scale: 0.95 },
  { opacity: 0, y: 58, rotateX: -10, scale: 0.95 },
  { opacity: 0, scale: 0.9, rotate: -2, y: 36 },
  { opacity: 0, scale: 0.92, rotate: 2, y: 36 },
];

function RevealCard({ children, className = '', variant = 0, delay = 0 }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : CARD_VARIANTS[variant % CARD_VARIANTS.length]}
      whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0, rotateX: 0, rotateY: 0, scale: 1 }}
      whileHover={reduced ? undefined : { y: -5, scale: 1.006 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={
        reduced
          ? { duration: 0 }
          : { type: 'spring', stiffness: 70, damping: 18, mass: 0.9, delay }
      }
      style={{ transformPerspective: 1100 }}
    >
      {children}
    </motion.div>
  );
}

export function About() {
  usePageMeta(
    'About Zelo — AI Agents, Apps & Ad Engines',
    'Zelo builds custom AI agents, websites, apps and Meta lead systems around how your business already works.',
    '/about',
  );

  return (
    <main className="about-page">
      <HumanSystemsExperience />

      {/* Section 1 — Hero: The Identity */}
      <section className="ab-hero">
        <div className="site-wrap ab-hero-inner">
          <p className="site-eyebrow">ABOUT ZELO</p>
          <h1>We build technology around how businesses actually work.</h1>
          <p className="site-lede">
            Zelo is a software solutions and AI automation company focused on helping businesses
            grow, scale, increase revenue and reduce repetitive operational work through
            thoughtfully engineered technology.
          </p>
          <p className="ab-hero-sub">
            We believe technology should solve real business problems, not introduce another
            layer of complexity.
          </p>
        </div>
      </section>

      {/* Section 2 — Who We Are */}
      <section className="ab-section" id="who-we-are">
        <div className="site-wrap ab-split">
          <div className="ab-split-title">
            <p className="site-eyebrow">Who we are</p>
            <h2>Not another tool. A technology partner.</h2>
          </div>
          <RevealCard className="ab-panel" variant={1}>
            <div className="ab-prose">
              <p>
                Zelo works with businesses to identify operational challenges and engineer solutions
                around their actual processes. Our work brings together AI automation, custom
                software, intelligent workflows and digital systems.
              </p>
              <p>We focus on practical outcomes:</p>
              <ul className="ab-outcomes">
                {OUTCOMES.map((item) => (
                  <li key={item}>
                    <Check size={16} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </RevealCard>
        </div>
      </section>

      {/* Section 3 — Why We Exist */}
      <section className="ab-section ab-section--band" id="why-we-exist">
        <div className="site-wrap ab-split">
          <div className="ab-split-title">
            <p className="site-eyebrow">Why we exist</p>
            <h2>From fragmented processes to engineered systems.</h2>
          </div>
          <RevealCard className="ab-panel" variant={2}>
            <div className="ab-prose">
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
                We are a service company, not a software vendor: every system is designed around
                your process, built for your business, and handed over with the guardrails and
                logging you need to run it with confidence.
              </p>
            </div>
          </RevealCard>
        </div>
      </section>

      {/* Section 4 — Our Principles */}
      <section className="ab-section" id="principles">
        <div className="site-wrap">
          <div className="ab-head">
            <div>
              <p className="site-eyebrow">Our principles</p>
              <h2>Principles we build by</h2>
            </div>
            <p>Six engineering commitments that guide how every system is scoped, built, and maintained.</p>
          </div>
          <div className="ab-principles-grid">
            {VALUES.map(([title, text], idx) => (
              <RevealCard
                key={title}
                className="ab-principle-card"
                variant={idx}
                delay={(idx % 3) * 0.06}
              >
                <div className="ab-card-meta">
                  <span className="ab-card-num">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="ab-card-dot" aria-hidden="true" />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </RevealCard>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5 — How We Work */}
      <section className="ab-section ab-section--band" id="process">
        <div className="site-wrap">
          <div className="ab-head">
            <div>
              <p className="site-eyebrow">Working with us</p>
              <h2>A clear process, no black box</h2>
            </div>
            <p>You always know what is being built, why, and what happens next.</p>
          </div>
          <div className="ab-process-grid">
            {APPROACH.map(([title, text], idx) => (
              <RevealCard
                key={title}
                className="ab-process-card"
                variant={idx + 1}
                delay={(idx % 3) * 0.05}
              >
                <span className="ab-card-num">{String(idx + 1).padStart(2, '0')}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </RevealCard>
            ))}
          </div>
          <ul className="ab-guardrails">
            {GUARDRAILS.map((item) => (
              <li key={item}>
                <Check size={17} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Section 6 — Meet the People Behind Zelo */}
      <section className="ab-section ab-section--calm" id="team">
        <div className="site-wrap">
          <div className="ab-head">
            <div>
              <p className="site-eyebrow">THE PEOPLE BEHIND THE SYSTEMS</p>
              <h2>Technology is built by people. Meet ours.</h2>
            </div>
            <p>
              Behind every system we engineer is a team bringing different perspectives, skills
              and ideas to the table.
            </p>
          </div>
          <TeamSection />
        </div>
      </section>

      {/* Section 7 — Founder */}
      <section className="ab-section ab-section--calm" id="founder">
        <div className="site-wrap ab-split">
          <div className="ab-split-title">
            <p className="site-eyebrow">Founder</p>
            <h2>Led by a builder, not a sales team.</h2>
          </div>
          <RevealCard className="ab-panel" variant={0}>
            <div className="ab-prose">
              <p>
                Zelo is led by <strong>Daksh Hardiya</strong>, based in Indore, India. Daksh
                co-founded TechSquarers, writes on technology for Cosmox Blogs, and has presented
                research at an international conference — alongside building web and AI systems
                across hackathons and client-style projects, from admissions platforms to civic
                reporting tools.
              </p>
              <p>
                That builder background is the point: when you work with Zelo, the person scoping
                your system is the person who understands how it will actually be engineered,
                integrated and maintained. You can see the work on{' '}
                <a
                  href="https://github.com/daksh-stack"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ab-founder-link"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                .
              </p>
            </div>
          </RevealCard>
        </div>
      </section>

      {/* Section 8 — Final CTA */}
      <section className="ab-cta-wrap" id="about-cta">
        <div className="site-wrap">
          <CtaBand />
        </div>
      </section>
    </main>
  );
}

export default About;

import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ALL_SERVICES } from '../data/siteData';
import { usePageMeta } from '../components/usePageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { NeuralInfrastructure } from '../components/NeuralInfrastructure';
import { routeByPath } from '../data/seo';
import './Services.css';

const SERVICE_STORIES = [
  {
    id: 'chatbots', num: '01', title: 'AI Chatbots & Customer Support Automation',
    eyebrow: 'CONVERSATIONS THAT KEEP MOVING',
    description: 'Give every customer a helpful first response, at any hour. We build AI-powered support experiences that understand questions, use your business knowledge, guide customers through common tasks and hand complex conversations to your team with the right context.',
    capabilities: ['Website and WhatsApp chat experiences', 'Knowledge-grounded answers and FAQs', 'Lead capture, qualification and routing', 'Human handoff with conversation context'],
    outcome: 'Faster responses. More consistent support. Fewer repetitive tickets.',
    visual: 'chat', cta: 'Automate customer support',
    enter: { opacity: 0, x: -90, rotateY: 18, scale: 0.92 },
  },
  {
    id: 'workflow', num: '02', title: 'Workflow & Business Process Automation',
    eyebrow: 'MAKE EVERY HANDOFF CONNECT',
    description: 'Replace repetitive, disconnected tasks with reliable workflows. We connect the tools your team already uses, move information between systems, trigger the right actions and keep people informed when their input is needed.',
    capabilities: ['Cross-platform app and API integrations', 'Approvals, alerts and task routing', 'Automated data entry and synchronization', 'Exception handling and workflow visibility'],
    outcome: 'Less manual coordination. Fewer missed steps. More time for meaningful work.',
    visual: 'workflow', cta: 'Connect my workflows',
    enter: { opacity: 0, y: 100, rotateX: -14, scale: 0.94 },
  },
  {
    id: 'leads', num: '03', title: 'AI-Powered Lead Generation Systems',
    eyebrow: 'FROM FIRST CLICK TO SALES CONVERSATION',
    description: 'Turn incoming interest into an organized, actionable pipeline. We build lead systems that capture enquiries, enrich and qualify prospects, prioritize follow-ups and help your sales team focus on conversations with genuine potential.',
    capabilities: ['Lead capture from web and campaign sources', 'AI-assisted qualification and scoring', 'Personalized follow-up workflows', 'CRM updates and meeting handoff'],
    outcome: 'A clearer pipeline, quicker follow-up and fewer promising leads going cold.',
    visual: 'leads', cta: 'Build my lead engine',
    enter: { opacity: 0, x: 100, rotateY: -18, scale: 0.93 },
  },
  {
    id: 'rag', num: '04', title: 'Document Processing & RAG Systems',
    eyebrow: 'TURN BUSINESS KNOWLEDGE INTO ANSWERS',
    description: 'Make information buried in documents easier to find and use. We build document intelligence and retrieval-augmented generation systems that process your content, retrieve relevant context and generate grounded answers for teams and customers.',
    capabilities: ['PDF, document and knowledge ingestion', 'Searchable vector knowledge bases', 'Context-aware retrieval and responses', 'Source references and access-aware retrieval'],
    outcome: 'Less time searching through files. More useful answers from your own knowledge.',
    visual: 'rag', cta: 'Unlock my business knowledge',
    enter: { opacity: 0, y: -80, rotateX: 16, scale: 0.94 },
  },
  {
    id: 'agents', num: '05', title: 'Custom AI Agents Development',
    eyebrow: 'AI THAT CAN WORK THROUGH A GOAL',
    description: 'Go beyond a single prompt or chatbot. We develop task-oriented AI agents that can reason through defined steps, use approved tools, interact with your systems and coordinate multi-step processes—with clear boundaries and human oversight where it matters.',
    capabilities: ['Tool-using and task-oriented agents', 'Multi-step planning and execution', 'API, database and business-tool access', 'Guardrails, approvals and observability'],
    outcome: 'Purpose-built AI systems that take work forward, not just generate text.',
    visual: 'agents', cta: 'Build a custom AI agent',
    enter: { opacity: 0, scale: 0.65, rotate: -12, y: 50 },
  },
  {
    id: 'strategy', num: '06', title: 'AI Strategy & Consulting',
    eyebrow: 'START WITH THE RIGHT PROBLEM',
    description: 'Adopting AI should begin with business value, not technology hype. We help identify high-impact opportunities, assess your data and systems, prioritize practical use cases and create a roadmap your team can execute and measure.',
    capabilities: ['AI opportunity and process assessment', 'Use-case prioritization by value and feasibility', 'Architecture and implementation roadmap', 'Build-versus-buy and tool selection guidance'],
    outcome: 'A practical path from AI experimentation to measurable business improvements.',
    visual: 'strategy', cta: 'Plan my AI roadmap',
    enter: { opacity: 0, x: -110, y: 35, rotate: 8, scale: 0.92 },
  },
  {
    id: 'software', num: '07', title: 'Custom AI-Integrated Software Solutions',
    eyebrow: 'SOFTWARE BUILT AROUND YOUR BUSINESS',
    description: 'When off-the-shelf tools do not fit, we build software around the way your business works. From internal platforms and customer portals to AI-enhanced applications, we bring interfaces, backend systems, data and intelligent capabilities together in one dependable product.',
    capabilities: ['Custom web applications and dashboards', 'AI features embedded into existing products', 'Backend, database and API engineering', 'Secure integrations and scalable architecture'],
    outcome: 'A cohesive digital product designed for your workflows and next stage of growth.',
    visual: 'software', cta: 'Build my software solution',
    enter: { opacity: 0, x: 110, rotateY: -20, scale: 0.9 },
  },
];

const SERVICE_SLUG_MAP = {
  chatbots: 'whatsapp-automation',
  workflow: 'ai-automation',
  leads: 'lead-management-automation',
  rag: 'ai-automation',
  agents: 'ai-automation',
  strategy: 'ai-automation',
  software: 'websites-apps',
};

const normalize = (value) => String(value || '').toLowerCase().replace(/[^a-z0-9]/g, '');

function getServiceSlug(story) {
  const match = ALL_SERVICES.find((service) => normalize(service.name) === normalize(story.title));
  if (match) return match.slug;
  return SERVICE_SLUG_MAP[story.id] || 'ai-automation';
}

function ChatVisual() {
  return <div className="ss-visual ss-chat">
    <div className="ss-visual-top"><span className="ss-live"><i /> SUPPORT AGENT / ONLINE</span><span className="ss-window-dots">•••</span></div>
    <div className="ss-chat-thread">
      <div className="ss-chat-msg ss-customer"><span className="ss-msg-avatar">JD</span><div><small>JAMIE · CUSTOMER</small><p>Can I change the delivery address for my order?</p></div></div>
      <div className="ss-chat-msg ss-ai"><span className="ss-ai-avatar">✳</span><div><small>ZELO AI · UNDERSTANDING REQUEST</small><p>Absolutely. I can help with that. Let me check your order first.</p><div className="ss-typing"><i /><i /><i /></div></div></div>
      <div className="ss-chat-result"><span>✓</span><div><b>Request identified</b><small>Order update · Ready for verification</small></div><em>Resolved path</em></div>
    </div>
    <div className="ss-chat-input"><span>Message the assistant...</span><b>↑</b></div>
    <span className="ss-orbit ss-orbit-a" /><span className="ss-orbit ss-orbit-b" />
  </div>;
}

function WorkflowVisual() {
  return <div className="ss-visual ss-workflow">
    <div className="ss-visual-top"><span className="ss-live"><i /> WORKFLOW / RUNNING</span><span className="ss-mini-label">FLOW 004</span></div>
    <div className="ss-flow-canvas">
      <div className="ss-flow-node ss-trigger"><span>↗</span><b>New request</b><small>Form submitted</small></div>
      <div className="ss-flow-line ss-line-one"><i /></div>
      <div className="ss-flow-node ss-process"><span>⌘</span><b>Validate data</b><small>Rules checked</small></div>
      <div className="ss-flow-line ss-line-two"><i /></div>
      <div className="ss-flow-branch"><div className="ss-flow-node ss-action"><span>✉</span><b>Notify team</b><small>Slack message</small></div><div className="ss-flow-node ss-action ss-action-two"><span>▤</span><b>Update CRM</b><small>Record saved</small></div></div>
      <div className="ss-flow-success"><i /> 3 steps completed <b>100%</b></div>
    </div>
  </div>;
}

function LeadsVisual() {
  return <div className="ss-visual ss-leads">
    <div className="ss-visual-top"><span className="ss-live"><i /> LEAD ENGINE / ACTIVE</span><span className="ss-mini-label">PIPELINE VIEW</span></div>
    <div className="ss-funnel">
      <div className="ss-funnel-stage ss-funnel-one"><span>01</span><b>New enquiries</b><strong>128</strong><i /></div>
      <div className="ss-funnel-stage ss-funnel-two"><span>02</span><b>AI qualified</b><strong>76</strong><i /></div>
      <div className="ss-funnel-stage ss-funnel-three"><span>03</span><b>High intent</b><strong>32</strong><i /></div>
      <div className="ss-funnel-stage ss-funnel-four"><span>04</span><b>Sales-ready</b><strong>18</strong><i /></div>
    </div>
    <div className="ss-lead-footer"><span>Qualification signal</span><div><i /></div><b>Strong fit</b></div>
    <small className="ss-demo-note">Illustrative pipeline · sample values</small>
  </div>;
}

function RagVisual() {
  return <div className="ss-visual ss-rag">
    <div className="ss-visual-top"><span className="ss-live"><i /> KNOWLEDGE SYSTEM / READY</span><span className="ss-mini-label">RETRIEVAL</span></div>
    <div className="ss-doc-stack"><div className="ss-doc ss-doc-back"><i /><i /><i /></div><div className="ss-doc ss-doc-mid"><i /><i /><i /><i /></div><div className="ss-doc ss-doc-front"><span>PDF</span><b>Operations<br />Handbook</b><small>42 pages · indexed</small></div></div>
    <div className="ss-rag-arrow">→</div>
    <div className="ss-rag-network"><span /><span /><span /><span /><span /><span /><b>VECTOR<br />INDEX</b></div>
    <div className="ss-rag-answer"><span>✳ RETRIEVED CONTEXT</span><p>“According to the operations handbook...”</p><small>3 relevant passages found <b>✓</b></small></div>
  </div>;
}

function AgentsVisual() {
  return <div className="ss-visual ss-agents">
    <div className="ss-visual-top"><span className="ss-live"><i /> AGENT RUNTIME / EXECUTING</span><span className="ss-mini-label">TASK 0081</span></div>
    <div className="ss-agent-core"><div className="ss-agent-ring ss-ring-one" /><div className="ss-agent-ring ss-ring-two" /><div className="ss-agent-orb">AI</div><span className="ss-agent-spark ss-spark-one" /><span className="ss-agent-spark ss-spark-two" /></div>
    <div className="ss-agent-task"><span>GOAL</span><b>Prepare weekly sales report</b><small>Planning → Tool use → Verification</small></div>
    <div className="ss-agent-tools"><span>DATABASE <b>✓</b></span><span>ANALYTICS <b>✓</b></span><span>REPORT <b>•••</b></span></div>
  </div>;
}

function StrategyVisual() {
  return <div className="ss-visual ss-strategy">
    <div className="ss-visual-top"><span className="ss-live"><i /> AI OPPORTUNITY MAP</span><span className="ss-mini-label">ASSESSMENT</span></div>
    <div className="ss-strategy-grid"><div className="ss-axis ss-axis-y">BUSINESS VALUE</div><div className="ss-axis ss-axis-x">IMPLEMENTATION FEASIBILITY →</div><div className="ss-quad"><span>TRANSFORM</span><span>PRIORITIZE</span><span>EXPLORE</span><span>DEFER</span><i className="ss-plot ss-plot-a" /><i className="ss-plot ss-plot-b" /><i className="ss-plot ss-plot-c" /><i className="ss-plot ss-plot-d" /></div></div>
    <div className="ss-roadmap"><span>01 DISCOVER</span><i /><span>02 PRIORITIZE</span><i /><span>03 ROADMAP</span></div>
  </div>;
}

function SoftwareVisual() {
  return <div className="ss-visual ss-software">
    <div className="ss-visual-top"><span className="ss-live"><i /> PRODUCT ARCHITECTURE</span><span className="ss-mini-label">SYSTEM MAP</span></div>
    <div className="ss-app-shell"><div className="ss-app-sidebar"><b>z.</b><i /><i /><i /><i /></div><div className="ss-app-main"><div className="ss-app-heading"><span /><span /></div><div className="ss-app-kpis"><i /><i /><i /></div><div className="ss-app-chart"><span /><span /><span /><span /><span /><span /><span /></div><div className="ss-app-bottom"><i /><i /></div></div></div>
    <div className="ss-module ss-module-api">API <b>↔</b></div><div className="ss-module ss-module-ai">✳ AI ENGINE <b>●</b></div><div className="ss-module ss-module-data">DATABASE <b>▤</b></div>
  </div>;
}

const VISUALS = [ChatVisual, WorkflowVisual, LeadsVisual, RagVisual, AgentsVisual, StrategyVisual, SoftwareVisual];

function ServiceStory({ story, index, active, onEnter, reduced }) {
  const sectionRef = useRef(null);
  const Visual = VISUALS[index];
  const slug = useMemo(() => getServiceSlug(story), [story]);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) onEnter(index);
    }, { threshold: 0.48, rootMargin: '-8% 0px -8% 0px' });
    observer.observe(node);
    return () => observer.disconnect();
  }, [index, onEnter]);

  const animation = reduced
    ? { opacity: 1, x: 0, y: 0, rotate: 0, rotateX: 0, rotateY: 0, scale: 1 }
    : story.enter;

  return <section className={`ss-story ss-story-${story.visual}${active ? ' is-active' : ''}`} id={`service-${story.id}`} ref={sectionRef}>
    <div className="ss-story-inner">
      <motion.div className="ss-copy-card" initial={animation} whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0, rotateX: 0, rotateY: 0, scale: 1 }} viewport={{ once: false, amount: 0.38 }} transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 72, damping: 18, mass: 0.85 }}>
        <div className="ss-card-topline"><span className="ss-number">{story.num}</span><span className="ss-eyebrow">{story.eyebrow}</span></div>
        <h2>{story.title}</h2>
        <p className="ss-description">{story.description}</p>
        <div className="ss-capability-label">WHAT WE CAN BUILD</div>
        <ul className="ss-capabilities">{story.capabilities.map((item) => <li key={item}><span>✓</span>{item}</li>)}</ul>
        <div className="ss-outcome"><span>THE BUSINESS IMPACT</span><p>{story.outcome}</p></div>
        <div className="ss-actions"><Link className="btn btn-primary" to={`/contact?service=${slug}`}>{story.cta} ↗</Link><Link className="ss-detail-link" to={`/services/${slug}`}>Explore service details <span>→</span></Link></div>
      </motion.div>
      <motion.div className="ss-visual-wrap" initial={reduced ? false : { opacity: 0, scale: 0.88, y: 38 }} whileInView={{ opacity: 1, scale: 1, y: 0 }} viewport={{ once: false, amount: 0.3 }} transition={reduced ? { duration: 0 } : { duration: 0.85, ease: [0.2, 0.75, 0.25, 1], delay: 0.12 }}>
        <div className="ss-visual-index"><span>ZELO / SYSTEMS</span><span>{story.num} — 07</span></div>
        <Visual />
        <div className="ss-visual-caption"><span className="ss-caption-pulse" /> INTERACTIVE CONCEPT / {story.num}</div>
      </motion.div>
    </div>
  </section>;
}

export function Services() {
  usePageMeta(
    'Services — ZeloAI',
    'AI chatbots, workflow automation, lead generation systems, RAG, custom AI agents, strategy, and AI-integrated software solutions.',
    '/services',
  );
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);

  const jumpTo = (index) => {
    document.getElementById(`service-${SERVICE_STORIES[index].id}`)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
  };

  return <div className="ss-page">
    <NeuralInfrastructure activeService={active} reducedMotion={Boolean(reduced)} />
    <section className="ss-intro">
      <div className="ss-intro-grid" aria-hidden="true" />
      <div className="site-wrap ss-intro-inner">
        <motion.p className="site-eyebrow" initial={reduced ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>INTELLIGENT SYSTEMS / BUILT AROUND YOUR BUSINESS</motion.p>
        <motion.h1 initial={reduced ? false : { opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.08 }}>Seven ways to make<br /><span className="accent">work move forward.</span></motion.h1>
        <motion.p className="ss-intro-lede" initial={reduced ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.2 }}>From customer conversations to complex business systems, we design and build practical AI solutions that remove friction, connect your tools and give your team room to grow.</motion.p>
        <motion.div className="ss-intro-bottom" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }}>
          <div className="ss-service-indexes">{SERVICE_STORIES.map((story, i) => <button key={story.id} className={active === i ? 'is-active' : ''} onClick={() => jumpTo(i)} aria-label={`Jump to service ${i + 1}: ${story.title}`}><span>{story.num}</span></button>)}</div>
          <span className="ss-scroll-hint"><i /> SCROLL TO EXPLORE</span>
        </motion.div>
      </div>
    </section>

    <div className="ss-progress-rail" aria-label={`Service ${active + 1} of 7`}><div className="ss-progress-fill" style={{ height: `${((active + 1) / SERVICE_STORIES.length) * 100}%` }} /></div>
    <nav className="ss-side-nav" aria-label="Explore services">{SERVICE_STORIES.map((story, i) => <button key={story.id} className={active === i ? 'is-active' : ''} onClick={() => jumpTo(i)} aria-label={`Go to ${story.title}`}><span>{story.num}</span><i>{story.title}</i></button>)}</nav>

    <section className="ss-stories" aria-label="Our services">{SERVICE_STORIES.map((story, index) => <ServiceStory key={story.id} story={story} index={index} active={active === index} onEnter={setActive} reduced={reduced} />)}</section>

    <section className="ss-combine">
      <div className="site-wrap ss-combine-inner">
        <p className="site-eyebrow">BETTER TOGETHER</p>
        <h2>One connected system.<br /><span className="accent">Built around your business.</span></h2>
        <p>These capabilities do not have to work in isolation. We can connect customer support, lead generation, internal workflows, knowledge and custom software into a coordinated system that fits the way your business operates.</p>
        <div className="ss-combine-flow"><span>Customer</span><i>→</i><span>AI systems</span><i>→</i><span>Connected workflows</span><i>→</i><span>Business outcomes</span></div>
        <Link className="btn btn-primary" to="/contact">Let's map your opportunity ↗</Link>
      </div>
    </section>
  </div>;
}

export default Services;

function ServiceMock({ slug }) {
  if (slug === 'ai-automation' || slug === 'whatsapp-automation' || slug === 'lead-management-automation') return (
    <div className="mock" aria-label="AI sales agent chat illustration">
      <div className="mock-head"><span className="live-dot" /> AI Sales Agent — Live</div>
      <div className="bubble agent">Hey! Thanks for reaching out. What is your monthly Meta ad spend?</div>
      <div className="bubble user">Around $5K/mo right now</div>
      <div className="bubble agent">Perfect! You qualify for our instant audit. I’ve reserved a Google Meet invite for you.</div>
    </div>
  );
  if (slug === 'websites-apps') return (
    <div className="mock" aria-label="Product dashboard illustration">
      <div className="browser-bar"><i /><i /><i /> zeloai.app/dashboard</div>
      <div className="dash-row"><span>New leads today</span><strong>48</strong></div>
      <div className="dash-row"><span>Meetings booked</span><strong>17</strong></div>
      <div className="dash-row"><span>Avg. first response</span><strong>4.2s</strong></div>
      <div style={{ marginTop: 18 }}><Link className="btn btn-primary btn-sm" to="/contact?service=websites-apps">Book Demo</Link></div>
    </div>
  );
  return (
    <div className="mock" aria-label="Campaign analytics illustration">
      <div className="mock-head" style={{ justifyContent: 'space-between' }}>
        <span>Campaign Analytics</span><span className="badge">Real-time</span>
      </div>
      <div className="analytics-grid">
        <div className="metric"><b>3.4×</b><span>ROAS</span></div>
        <div className="metric"><b>$4.20</b><span>CPL</span></div>
        <div className="metric"><b>152</b><span>Leads/Mo</span></div>
        <div className="metric"><b>62%</b><span>Reply Rate</span></div>
      </div>
    </div>
  );
}

export function ServiceDetail() {
  const { slug } = useParams();
  const service = ALL_SERVICES.find((s) => s.slug === slug);
  const [openFaq, setOpenFaq] = useState(0);
  const route = routeByPath(`/services/${slug}`);
  usePageMeta(
    route ? route.title : 'Service — ZeloAI',
    route ? route.description : 'ZeloAI services.',
    `/services/${slug}`,
    route ? route.schema : undefined,
  );
  if (!service) return <Navigate to="/404" replace />;
  const related = ALL_SERVICES.filter((s) => s.slug !== slug).slice(0, 4);
  return (
    <>
      <section className="page-hero">
        <div className="site-wrap">
          <Breadcrumbs items={[['Home', '/'], ['Services', '/services'], [service.name, `/services/${service.slug}`]]} />
          <p className="site-eyebrow">{service.num} — Service</p>
          <h1>{service.name}</h1>
          <p className="site-lede">{service.short}</p>
          <div className="site-cta-row" style={{ marginTop: 30 }}>
            <Link className="btn btn-primary" to={`/contact?service=${service.slug}`}>Book Free Audit ↗</Link>
            <Link className="btn btn-ghost" to="/demo">Try Live Demo →</Link>
          </div>
        </div>
      </section>
      <section className="site-section site-section--line" style={{ paddingTop: 64 }}>
        <div className="site-wrap two-col">
          <div>
            <p className="site-eyebrow">The Problem</p>
            <div className="prose"><p>{service.problem}</p></div>
            <p className="site-eyebrow" style={{ marginTop: 40 }}>Our Approach</p>
            <div className="prose"><p>{service.approach}</p></div>
            <div className="chips">{service.capabilities.map((c) => <span className="chip" key={c}>{c}</span>)}</div>
          </div>
          <div>
            <ServiceMock slug={service.slug} />
            <article className="card" style={{ marginTop: 22 }}>
              <h3>What you get</h3>
              <ul className="check-list">{service.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>
            </article>
          </div>
        </div>
      </section>
      <section className="site-section site-section--alt">
        <div className="site-wrap">
          <div className="site-head"><p className="site-eyebrow">Process</p><h2>How It Runs</h2></div>
          <div className="steps" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(190px,1fr))' }}>
            {service.process.map(([t, d], i) => (
              <article className="step" key={t}><p className="card-num">0{i + 1}</p><h3>{t}</h3><p>{d}</p></article>
            ))}
          </div>
        </div>
      </section>
      <section className="site-section">
        <div className="site-wrap two-col">
          <div>
            <div className="site-head" style={{ marginBottom: 24 }}><p className="site-eyebrow">FAQ</p><h2>Common Questions</h2></div>
            {service.faqs.map(([q, a], i) => (
              <div className="faq" key={q}>
                <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i}>{q}<span>{openFaq === i ? '−' : '+'}</span></button>
                {openFaq === i && <p className="faq-body">{a}</p>}
              </div>
            ))}
          </div>
          <div>
            <div className="site-head" style={{ marginBottom: 24 }}><p className="site-eyebrow">Related</p><h2>Pairs Well With</h2></div>
            <div style={{ display: 'grid', gap: 16 }}>
              {related.map((s) => (
                <article className="card hoverable" key={s.slug}>
                  <p className="card-num">{s.num}</p><h3>{s.name}</h3><p>{s.short}</p>
                  <Link className="card-link" to={`/services/${s.slug}`}>See how it works →</Link>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

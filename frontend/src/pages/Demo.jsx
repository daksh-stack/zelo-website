import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../components/usePageMeta';
import { motion, useReducedMotion } from 'framer-motion';
import { LivingAutomationGraph } from '../components/LivingAutomationGraph';
import './Demo.css';

const fmt = (n) => Math.round(n).toLocaleString('en-US');
const money = (n, currency) => new Intl.NumberFormat('en-US', {
  style: 'currency', currency, maximumFractionDigits: 0,
}).format(n);

const steps = [
  ['Enquiry captured', 'A website form or message enters the system.'],
  ['Intent understood', 'AI identifies the request, urgency and key details.'],
  ['Lead qualified', 'The enquiry is checked against your business criteria.'],
  ['Team receives context', 'A structured summary is prepared for the right person.'],
  ['Follow-up organised', 'The next action is prepared and tracked.'],
];

const examples = [
  'When a customer enquires, collect their requirements, qualify the request and send the details to my team.',
  'When an invoice arrives, extract the information, check the fields and route it for approval.',
  'When a new lead comes in, understand their needs, prioritise them and prepare a follow-up.',
];

const CARD_ENTRIES = [
  { opacity: 0, x: -90, y: 25, rotateY: 12, scale: 0.94 },
  { opacity: 0, y: 90, rotateX: -12, scale: 0.94 },
  { opacity: 0, x: 90, y: 20, rotateY: -12, scale: 0.94 },
  { opacity: 0, scale: 0.78, rotate: -5, y: 45 },
];

function RevealCard({ children, className = '', variant = 0, delay = 0 }) {
  const reduced = useReducedMotion();
  return <motion.div
    className={className}
    initial={reduced ? false : CARD_ENTRIES[variant % CARD_ENTRIES.length]}
    whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0, rotateX: 0, rotateY: 0, scale: 1 }}
    whileHover={reduced ? undefined : { y: -5, scale: 1.008 }}
    viewport={{ once: false, amount: 0.22, margin: '0px 0px -8% 0px' }}
    transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 68, damping: 17, mass: 0.9, delay }}
    style={{ transformPerspective: 1100 }}
  >{children}</motion.div>;
}

function Slider({ label, value, min, max, step = 1, suffix = '', prefix = '', onChange, hint }) {
  return <label className="gl-field">
    <span><span>{label}</span><b>{prefix}{fmt(value)}{suffix}</b></span>
    <input type="range" min={min} max={max} step={step} value={value} onChange={e => onChange(+e.target.value)} />
    <small><span>{prefix}{fmt(min)}{suffix}</span><span>{prefix}{fmt(max)}{suffix}</span></small>
    {hint && <em>{hint}</em>}
  </label>;
}

export function Demo() {
  usePageMeta('Business Growth Lab — Zelo', 'Explore how AI automation could improve revenue opportunities, reduce repetitive work and increase operational capacity.', '/demo');

  const [currency, setCurrency] = useState('USD');
  const [leads, setLeads] = useState(500);
  const [conversion, setConversion] = useState(8);
  const [deal, setDeal] = useState(1200);
  const [hours, setHours] = useState(35);
  const [hourlyCost, setHourlyCost] = useState(20);
  const [uplift, setUplift] = useState(2);
  const [automation, setAutomation] = useState(40);
  const [active, setActive] = useState(-1);
  const [process, setProcess] = useState('');
  const [blueprint, setBlueprint] = useState(false);

  const result = useMemo(() => {
    const currentCustomers = leads * conversion / 100;
    const scenarioRate = Math.min(100, conversion + uplift);
    const scenarioCustomers = leads * scenarioRate / 100;
    const extraCustomers = Math.max(0, scenarioCustomers - currentCustomers);
    const recoveredHours = hours * automation / 100;
    return {
      currentCustomers, scenarioRate, extraCustomers,
      extraRevenue: extraCustomers * deal,
      recoveredHours,
      capacityValue: recoveredHours * 4.33 * hourlyCost,
    };
  }, [leads, conversion, deal, hours, hourlyCost, uplift, automation]);

  const reset = () => {
    setLeads(500); setConversion(8); setDeal(1200);
    setHours(35); setHourlyCost(20); setUplift(2); setAutomation(40);
  };

  return <main className="growth-lab">
    <LivingAutomationGraph
      leads={leads}
      uplift={uplift}
      automation={automation}
      workflowStep={active}
      blueprintReady={blueprint}
    />
    <section className="gl-hero">
      <div className="site-wrap gl-hero-grid">
        <div>
          <p className="site-eyebrow">ZELO BUSINESS GROWTH LAB</p>
          <h1>Your business has an operational ceiling. <span className="accent">AI can help you break through it.</span></h1>
          <p className="site-lede">More revenue opportunities. Less repetitive work. Greater operating capacity. Explore what intelligent automation could change inside your business.</p>
          <div className="gl-actions">
            <a className="btn btn-primary" href="#impact">Explore your business impact ↓</a>
            <a className="gl-text-link" href="#workflow">See how it works ↗</a>
          </div>
          <div className="gl-tags"><span>Revenue opportunities</span><span>Operational efficiency</span><span>Scalable systems</span></div>
        </div>
        <div className="gl-visual" aria-label="Connected business systems illustration">
          <div className="gl-visual-meta"><span>BUSINESS SYSTEMS / 001</span><span>● CONNECTED CONCEPT</span></div>
          <div className="gl-network">
            <div className="gl-ring r1"/><div className="gl-ring r2"/><div className="gl-ring r3"/>
            <div className="gl-core"><b>Z</b><small>INTELLIGENCE<br/>LAYER</small></div>
            <span className="gl-node n1">01 / LEADS</span><span className="gl-node n2">02 / OPS</span>
            <span className="gl-node n3">03 / DATA</span><span className="gl-node n4">04 / GROWTH</span>
          </div>
          <div className="gl-visual-meta gl-bottom"><span>INPUT → INTELLIGENCE → ACTION</span><span>ZELO / SYSTEMS DESIGN</span></div>
        </div>
      </div>
      <div className="gl-hero-foot"><span>DESIGNED AROUND BUSINESS OUTCOMES</span><span>SCROLL TO EXPLORE ↓</span></div>
    </section>

    <section className="gl-section" id="impact">
      <div className="site-wrap">
        <div className="gl-heading"><div><p className="site-eyebrow">01 / BUSINESS IMPACT SIMULATOR</p><h2>Put your business numbers into the equation.</h2></div><p>Use your own operating figures to explore a hypothetical improvement scenario. You control the assumptions.</p></div>
        <RevealCard className="gl-simulator gl-hover-card" variant={0}>
          <div className="gl-inputs">
            <div className="gl-panel-head"><div><small>YOUR CURRENT OPERATIONS</small><h3>Configure your baseline</h3></div>
              <label className="gl-currency">Currency<select value={currency} onChange={e => setCurrency(e.target.value)}><option value="USD">USD ($)</option><option value="INR">INR (₹)</option></select></label>
            </div>
            <Slider label="Monthly enquiries / leads" value={leads} min={50} max={5000} step={50} onChange={setLeads}/>
            <Slider label="Current lead-to-customer conversion" value={conversion} min={1} max={40} suffix="%" onChange={setConversion} hint="Percentage of enquiries that become paying customers."/>
            <Slider label="Average value of a new customer" value={deal} min={100} max={10000} step={100} prefix={currency === 'USD' ? '$' : '₹'} onChange={setDeal}/>
            <Slider label="Weekly hours spent on repetitive work" value={hours} min={5} max={100} suffix=" hrs" onChange={setHours}/>
            <Slider label="Estimated cost per working hour" value={hourlyCost} min={5} max={200} prefix={currency === 'USD' ? '$' : '₹'} onChange={setHourlyCost}/>
            <div className="gl-divider">EXPLORE A HYPOTHETICAL SCENARIO</div>
            <Slider label="Conversion-rate improvement assumed" value={uplift} min={0} max={10} suffix=" percentage points" onChange={setUplift} hint="An assumption you choose, not a promised Zelo result."/>
            <Slider label="Repetitive work automated" value={automation} min={0} max={90} suffix="%" onChange={setAutomation} hint="Share of the selected workload modelled as automatable."/>
            <button className="gl-reset" onClick={reset} type="button">↺ Reset assumptions</button>
          </div>
          <div className="gl-results">
            <div className="gl-panel-head"><div><small>YOUR SCENARIO</small><h3>Potential business impact</h3></div><span className="gl-estimate">ESTIMATE</span></div>
            <div className="gl-primary-result"><span>Illustrative additional monthly revenue</span><strong>{money(result.extraRevenue, currency)}</strong><small>Based on your selected conversion improvement and average customer value.</small></div>
            <div className="gl-metrics">
              <article><span>Additional customers / month</span><b>{fmt(result.extraCustomers)}</b><small>Scenario vs. current baseline</small></article>
              <article><span>Potential hours recovered / week</span><b>{result.recoveredHours.toFixed(1)}</b><small>Based on your automation assumption</small></article>
              <article><span>Current customers / month</span><b>{fmt(result.currentCustomers)}</b><small>At your current conversion rate</small></article>
              <article><span>Scenario conversion rate</span><b>{result.scenarioRate.toFixed(1)}%</b><small>Current rate plus selected uplift</small></article>
            </div>
            <div className="gl-capacity"><small>MODELLED VALUE OF RECOVERED CAPACITY</small><b>{money(result.capacityValue, currency)} <i>/ month</i></b><p>Calculated using your hourly cost input. This is not guaranteed cash savings.</p></div>
            <p className="gl-caveat"><b>Important:</b> These are scenario calculations, not forecasts or guarantees. They exclude implementation fees, software costs, margins, seasonality and changes in lead quality. Actual outcomes depend on your process, data and implementation.</p>
            <Link className="btn btn-primary gl-full" to="/contact">Discuss an opportunity with Zelo ↗</Link>
          </div>
        </RevealCard>
      </div>
    </section>

    <section className="gl-section gl-workflow-section" id="workflow">
      <div className="site-wrap">
        <div className="gl-heading"><div><p className="site-eyebrow">02 / BEFORE VS. AI-ASSISTED</p><h2>Less chasing tasks. More moving business forward.</h2></div><p>See how a repetitive enquiry-handling process could be redesigned with an intelligent automation layer.</p></div>
        <div className="gl-flow-grid">
          <RevealCard className="gl-flow-card gl-hover-card" variant={0}>
            <h3><i className="manual-dot"/> Traditional process</h3>
            {['Enquiry arrives','Someone checks the message','Details are copied manually','Team decides who should respond','Follow-up depends on availability'].map((s,i)=><div className="gl-manual-step" key={s}><b>0{i+1}</b>{s}</div>)}
            <p className="gl-muted">Manual hand-offs can introduce delays and inconsistent follow-up.</p>
          </RevealCard>
          <RevealCard className="gl-flow-card gl-hover-card" variant={2} delay={0.08}>
            <h3><i className="auto-dot"/> AI-assisted process</h3>
            {steps.map(([title,detail],i)=><div className={`gl-auto-step ${active >= i ? 'done' : ''}`} key={title}><b>0{i+1}</b><div><strong>{title}</strong><small>{detail}</small></div><span>{active > i ? '✓' : active === i ? '•••' : '○'}</span></div>)}
            <div className="gl-run-row"><button className="btn btn-primary" type="button" onClick={()=>setActive(active === 4 ? 0 : Math.min(4, active + 1))}>{active === 4 ? '↻ Reset simulation' : active < 0 ? '▶ Run workflow simulation' : 'Run next step →'}</button><small>Illustrative workflow · no live systems connected</small></div>
          </RevealCard>
        </div>
        <p className="gl-muted gl-disclaimer">Conceptual demonstration only. A production system would be designed around your software, business rules, permissions and human approval requirements.</p>
      </div>
    </section>

    <section className="gl-section" id="builder">
      <div className="site-wrap gl-builder-grid">
        <div className="gl-builder-copy"><p className="site-eyebrow">03 / DESCRIBE → DESIGN</p><h2>Tell us what slows your business down.</h2><p>Describe a repetitive process in plain language. Explore how it could be structured as an AI-assisted workflow, with clear steps and human checkpoints.</p>
          <ul><li><b>01</b> Understand the process</li><li><b>02</b> Map the automation steps</li><li><b>03</b> Keep people in control where needed</li></ul>
        </div>
        <RevealCard className="gl-builder-card gl-hover-card" variant={3}>
          <div className="gl-builder-head"><small>PROCESS DESIGN WORKSPACE</small><span>● READY</span></div>
          <label htmlFor="gl-process">What process would you like to improve?</label>
          <textarea id="gl-process" rows="5" maxLength="700" value={process} onChange={e=>{setProcess(e.target.value);setBlueprint(false);}} placeholder="Example: When a new customer contacts us, collect their requirements, check whether they are a good fit, and send the details to the right team member…"/>
          <small className="gl-example-label">NEED AN EXAMPLE?</small>
          <div className="gl-examples">{examples.map((x,i)=><button type="button" key={x} onClick={()=>{setProcess(x);setBlueprint(false);}}><b>0{i+1}</b>{x}</button>)}</div>
          <button className="btn btn-primary gl-full" type="button" disabled={!process.trim()} onClick={()=>setBlueprint(true)}>Design my workflow ↗</button>
          {blueprint && <div className="gl-blueprint" aria-live="polite"><div className="gl-builder-head"><small>ILLUSTRATIVE WORKFLOW BLUEPRINT</small><span>DRAFT</span></div><blockquote>“{process}”</blockquote>
            {['Capture the event or incoming request','Extract information and understand intent','Apply business rules and qualification criteria','Route exceptions or approvals to the right person','Prepare the next action and record the outcome'].map((s,i)=><div className="gl-blueprint-step" key={s}><b>0{i+1}</b>{s}</div>)}
            <div className="gl-human"><b>Human checkpoint</b><p>Uncertain cases, sensitive decisions and approvals should be routed to an authorised team member. Exact rules are defined during solution design.</p></div>
            <Link className="btn btn-secondary gl-full" to="/contact">Discuss this workflow with Zelo ↗</Link>
          </div>}
        </RevealCard>
      </div>
    </section>

    <section className="gl-section gl-approach"><div className="site-wrap"><div className="gl-heading"><div><p className="site-eyebrow">04 / THE ZELO APPROACH</p><h2>We don't automate for the sake of automation.</h2></div><p>We start with the business problem, then engineer the right system around it.</p></div>
      <div className="gl-approach-grid">
        {[
          ['01 / IDENTIFY','Find the friction.','Understand where time, opportunities and operational capacity are being lost.'],
          ['02 / ENGINEER','Design the system.','Build an architecture that fits your workflows, tools, people and business rules.'],
          ['03 / IMPROVE','Measure what matters.','Evaluate performance against meaningful operational and commercial outcomes.'],
        ].map(([eyebrow,title,body],i)=><RevealCard key={eyebrow} className="gl-approach-card gl-hover-card" variant={i} delay={i*.07}><small>{eyebrow}</small><h3>{title}</h3><p>{body}</p></RevealCard>)}
      </div>
    </div></section>

    <section className="gl-final"><div className="site-wrap"><RevealCard className="gl-final-card gl-hover-card" variant={3}><p className="site-eyebrow">LET'S ENGINEER YOUR NEXT ADVANTAGE</p><h2>Stop letting repetitive work limit your business.</h2><p>Bring us a business challenge. We'll help identify where intelligent automation can make a meaningful difference.</p><Link className="btn btn-primary" to="/contact">Request a business consultation ↗</Link><span>ZELO / BUSINESS SYSTEMS</span></RevealCard></div></section>
  </main>;
}

export default Demo;

import { useEffect, useId, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import "./AgentHub.css";

const INPUTS = [
  {
    id: "instagram",
    title: "Instagram Ad",
    detail: "Paid social lead",
    icon: "instagram",
  },
  {
    id: "website",
    title: "Website Form",
    detail: "Inbound enquiry",
    icon: "website",
  },
  {
    id: "whatsapp",
    title: "WhatsApp",
    detail: "New conversation",
    icon: "whatsapp",
  },
];

const OUTPUTS = [
  {
    id: "meeting",
    title: "Meeting booked",
    detail: "Calendar invite sent",
    icon: "calendar",
  },
  {
    id: "crm",
    title: "CRM updated",
    detail: "Lead record synced",
    icon: "database",
  },
  {
    id: "followup",
    title: "Follow-up sent",
    detail: "Personalized message",
    icon: "send",
  },
];

const STAGES = [
  { label: "Listening for incoming leads", short: "Listening" },
  { label: "Qualifying the new lead", short: "Qualifying" },
  { label: "Preparing a personalized response", short: "Personalizing" },
  { label: "Checking availability and booking", short: "Scheduling" },
  { label: "Syncing records and confirming", short: "Completed" },
];

// Matches CSS desktop grid row geometry: 3 rows of 68px spanning 244px.
const FLOW_HEIGHT = 244;
const ROW_CENTERS = [34, 122, 210];
const CORE_CENTER_Y = FLOW_HEIGHT / 2;
const CORE_RADIUS = 63;

function AgentIcon({ name }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  switch (name) {
    case "instagram":
      return (
        <svg {...common}>
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="3.7" />
          <circle cx="17.6" cy="6.6" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "website":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="16" rx="2.5" />
          <path d="M3 8.5h18M7 6.2h.01M10 6.2h.01M7 12h10M7 15.5h6" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg {...common}>
          <path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.4-4A8 8 0 1 1 20 11.5Z" />
          <path d="M9 8.5c.5 2.4 2.1 4 4.5 4.5l1.2-1.1 2 1c-.2 1.4-1.2 2.2-2.6 2.1-3.6-.4-6.2-3-6.6-6.6-.1-1.4.7-2.4 2.1-2.6l1 2L9 8.5Z" />
        </svg>
      );
    case "calendar":
      return (
        <svg {...common}>
          <rect x="3.5" y="5" width="17" height="16" rx="2.5" />
          <path d="M7.5 3v4M16.5 3v4M3.5 9.5h17M8 13h2M14 13h2M8 16.5h2" />
        </svg>
      );
    case "database":
      return (
        <svg {...common}>
          <ellipse cx="12" cy="5" rx="8" ry="2.8" />
          <path d="M4 5v6c0 1.6 3.6 2.8 8 2.8s8-1.2 8-2.8V5M4 11v6c0 1.6 3.6 2.8 8 2.8s8-1.2 8-2.8v-6" />
        </svg>
      );
    case "send":
      return (
        <svg {...common}>
          <path d="m21 3-7.2 18-3.6-7.2L3 10.2 21 3Z" />
          <path d="M10.2 13.8 15 9" />
        </svg>
      );
    default:
      return null;
  }
}

function FlowPath({ id, d, active, strokeUrl, side, reduced, delay = "0s" }) {
  return (
    <g>
      <path d={d} className="ah-link-base" />
      <path
        d={d}
        stroke={strokeUrl}
        className={`ah-link-active ${active ? "is-active" : ""}`}
      />
      {active && !reduced && (
        <circle r="3.4" className={`ah-flow-particle ah-flow-particle--${side}`}>
          <animateMotion
            dur="1.85s"
            begin={delay}
            repeatCount="indefinite"
          >
            <mpath href={`#${id}`} />
          </animateMotion>
        </circle>
      )}
      <path id={id} d={d} className="ah-path-reference" />
    </g>
  );
}

export default function AgentHub() {
  const prefersReducedMotion = useReducedMotion();
  const reduced = prefersReducedMotion === true;
  const instanceId = useId().replace(/:/g, "");
  const connectorRef = useRef(null);

  const [connectorWidth, setConnectorWidth] = useState(390);
  const [progress, setProgress] = useState(reduced ? 100 : 0);
  const [seconds, setSeconds] = useState(reduced ? 4.2 : 0);
  const [stage, setStage] = useState(reduced ? 4 : 0);
  const [runKey, setRunKey] = useState(0);

  // Measure middle connector column so SVG viewBox matches CSS pixels 1:1 (perfect circles & dashes).
  useEffect(() => {
    const el = connectorRef.current;
    if (!el) return undefined;

    const measure = () => {
      const nextWidth = Math.round(el.getBoundingClientRect().width);
      if (nextWidth > 0) {
        setConnectorWidth((prev) => (prev === nextWidth ? prev : nextWidth));
      }
    };

    measure();

    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", measure);
      return () => window.removeEventListener("resize", measure);
    }

    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduced) {
      setProgress(100);
      setSeconds(4.2);
      setStage(4);
      return undefined;
    }

    const ACTIVE_MS = 4200;
    const CYCLE_MS = 6200;
    const start = performance.now();
    let frame = 0;
    let lastUpdate = 0;

    const tick = (now) => {
      const elapsed = (now - start) % CYCLE_MS;
      const activeElapsed = Math.min(elapsed, ACTIVE_MS);
      const nextProgress = Math.min(100, (activeElapsed / ACTIVE_MS) * 100);
      const nextStage =
        nextProgress < 14 ? 0 :
        nextProgress < 36 ? 1 :
        nextProgress < 61 ? 2 :
        nextProgress < 84 ? 3 : 4;

      if (now - lastUpdate >= 70 || nextProgress === 100 || nextProgress === 0) {
        setProgress(Math.round(nextProgress));
        setSeconds(Math.min(activeElapsed / 1000, ACTIVE_MS / 1000));
        setStage(nextStage);
        lastUpdate = now;
      }

      frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [reduced, runKey]);

  const score = 64 + Math.round(progress * 0.3);
  const isComplete = progress >= 100;

  const inputActive = [progress >= 5, progress >= 13, progress >= 22];
  const outputActive = [progress >= 72, progress >= 84, progress >= 95];

  const centerX = connectorWidth / 2;
  const leftTargetX = Math.max(24, centerX - CORE_RADIUS + 4);
  const rightStartX = Math.min(connectorWidth - 24, centerX + CORE_RADIUS - 4);
  const leftSpan = Math.max(12, leftTargetX);
  const rightSpan = Math.max(12, connectorWidth - rightStartX);

  const inputPaths = ROW_CENTERS.map((y) => {
    if (y === CORE_CENTER_Y) {
      return `M0 ${y} L${leftTargetX} ${CORE_CENTER_Y}`;
    }
    const c1 = (leftSpan * 0.56).toFixed(1);
    const c2 = (leftTargetX - leftSpan * 0.44).toFixed(1);
    return `M0 ${y} C${c1} ${y} ${c2} ${CORE_CENTER_Y} ${leftTargetX} ${CORE_CENTER_Y}`;
  });

  const outputPaths = ROW_CENTERS.map((y) => {
    if (y === CORE_CENTER_Y) {
      return `M${rightStartX} ${CORE_CENTER_Y} L${connectorWidth} ${y}`;
    }
    const c1 = (rightStartX + rightSpan * 0.44).toFixed(1);
    const c2 = (connectorWidth - rightSpan * 0.56).toFixed(1);
    return `M${rightStartX} ${CORE_CENTER_Y} C${c1} ${CORE_CENTER_Y} ${c2} ${y} ${connectorWidth} ${y}`;
  });

  const handleReplay = () => {
    setProgress(0);
    setSeconds(0);
    setStage(0);
    setRunKey((value) => value + 1);
  };

  return (
    <section className="agent-hub" aria-labelledby={`${instanceId}-title`}>
      <div className="ah-topline">
        <div className="ah-heading-group">
          <div className="ah-kicker">
            <span className="ah-kicker-mark" aria-hidden="true" />
            AUTOMATION WORKFLOW
          </div>
          <div className="ah-title-line">
            <div>
              <h3 id={`${instanceId}-title`}>AI Agent Hub</h3>
              <p className="ah-subtitle">
                One intelligent engine. Every lead channel. Actions completed automatically.
              </p>
            </div>
            <span className="ah-mode-label">
              <span className="ah-live-dot" aria-hidden="true" />
              DEMO MODE
            </span>
          </div>
        </div>

        <div className="ah-header-actions">
          <div className="ah-score-card" aria-label={`Illustrative lead score ${score} out of 100`}>
            <span className="ah-score-caption">LEAD SCORE</span>
            <div className="ah-score-value">
              <strong>{score}</strong>
              <span>/100</span>
            </div>
            <div className="ah-score-track">
              <i style={{ width: `${score}%` }} />
            </div>
          </div>
          {!reduced && (
            <button
              type="button"
              className="ah-replay"
              onClick={handleReplay}
              aria-label="Replay the workflow animation"
              title="Replay demo"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20 7v5h-5M4.8 16.5A8 8 0 0 0 19.2 12M19.2 7.5A8 8 0 0 0 4 12" />
              </svg>
            </button>
          )}
        </div>
      </div>

      <div className="ah-status-strip" aria-live="polite" aria-atomic="true">
        <span className={`ah-status-indicator ${isComplete ? "is-done" : "is-running"}`} aria-hidden="true" />
        <span className="ah-status-copy">{isComplete ? "Workflow completed" : STAGES[stage].label}</span>
        <span className="ah-status-separator" aria-hidden="true">/</span>
        <span className="ah-status-detail">{isComplete ? "Ready for the next lead" : "Autonomous processing"}</span>
        <span className="ah-elapsed">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="13" r="8" />
            <path d="M12 9v4l2.5 2.5M9 2h6" />
          </svg>
          {seconds.toFixed(1)}s
        </span>
      </div>

      <div className="ah-progress-track" aria-label={`Workflow ${progress}% complete`}>
        <motion.div
          className="ah-progress-fill"
          animate={{ width: `${progress}%` }}
          transition={{ duration: reduced ? 0 : 0.16, ease: "linear" }}
        />
      </div>

      <div
        className="ah-flow"
        aria-label="Lead sources flow into an AI engine which triggers automated actions"
      >
        {/* Column headers row */}
        <div className="ah-col-label ah-col-label--in">
          <span>01</span> INPUT CHANNELS
        </div>
        <div className="ah-col-label ah-col-label--core">
          <span>02</span> AI ENGINE
        </div>
        <div className="ah-col-label ah-col-label--out">
          <span>03</span> AUTOMATED ACTIONS
        </div>

        {/* Column 1: Input Channels */}
        <div className="ah-node-stack ah-node-stack--in">
          {INPUTS.map((item, index) => (
            <motion.div
              key={item.id}
              className={`ah-node ah-node--input ${inputActive[index] ? "is-active" : ""}`}
              initial={reduced ? false : { opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <span className="ah-node-icon ah-node-icon--orange">
                <AgentIcon name={item.icon} />
              </span>
              <span className="ah-node-text">
                <strong>{item.title}</strong>
                <small>{item.detail}</small>
              </span>
              <span className="ah-node-state" aria-label={inputActive[index] ? "Received" : "Waiting"}>
                {inputActive[index] ? "✓" : "·"}
              </span>
              <span className="ah-node-port ah-node-port--in" aria-hidden="true" />
            </motion.div>
          ))}
        </div>

        {/* Column 2: Connectors + Centered AI Core */}
        <div className="ah-core-stage" ref={connectorRef}>
          <svg
            className="ah-flow-svg"
            viewBox={`0 0 ${connectorWidth} ${FLOW_HEIGHT}`}
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id={`${instanceId}-in-grad`}
                gradientUnits="userSpaceOnUse"
                x1="0"
                y1="0"
                x2={leftTargetX}
                y2="0"
              >
                <stop offset="0%" className="ah-grad-in-start" />
                <stop offset="100%" className="ah-grad-in-end" />
              </linearGradient>
              <linearGradient
                id={`${instanceId}-out-grad`}
                gradientUnits="userSpaceOnUse"
                x1={rightStartX}
                y1="0"
                x2={connectorWidth}
                y2="0"
              >
                <stop offset="0%" className="ah-grad-out-start" />
                <stop offset="100%" className="ah-grad-out-end" />
              </linearGradient>
            </defs>

            {inputPaths.map((path, index) => (
              <FlowPath
                key={`in-${index}`}
                id={`${instanceId}-input-path-${index}`}
                d={path}
                active={inputActive[index]}
                strokeUrl={`url(#${instanceId}-in-grad)`}
                side="in"
                reduced={reduced}
                delay={`${index * 0.24}s`}
              />
            ))}
            {outputPaths.map((path, index) => (
              <FlowPath
                key={`out-${index}`}
                id={`${instanceId}-output-path-${index}`}
                d={path}
                active={outputActive[index]}
                strokeUrl={`url(#${instanceId}-out-grad)`}
                side="out"
                reduced={reduced}
                delay={`${index * 0.28}s`}
              />
            ))}
          </svg>

          <motion.div
            className={`ah-ai-core ${isComplete ? "is-complete" : "is-processing"}`}
            initial={reduced ? false : { opacity: 0, scale: 0.86 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <span className="ah-core-aura" aria-hidden="true" />
            <span className="ah-core-ring ah-core-ring--outer" aria-hidden="true" />
            <span className="ah-core-ring ah-core-ring--inner" aria-hidden="true" />
            <span className="ah-core-orbit-dot ah-core-orbit-dot--one" aria-hidden="true" />
            <span className="ah-core-orbit-dot ah-core-orbit-dot--two" aria-hidden="true" />
            <span className="ah-core-center">
              <span className="ah-core-spark" aria-hidden="true">✳</span>
              <strong>AI</strong>
              <small>{isComplete ? "READY" : "THINKING"}</small>
            </span>
          </motion.div>
          <span className="ah-core-caption">ZELO INTELLIGENCE</span>
        </div>

        {/* Mobile-only vertical connectors */}
        <div className="ah-mobile-connector ah-mobile-connector--in" aria-hidden="true">
          <span className={`ah-mobile-line ${inputActive[0] ? "is-active" : ""}`} />
        </div>
        <div className="ah-mobile-connector ah-mobile-connector--out" aria-hidden="true">
          <span className={`ah-mobile-line ${outputActive[0] ? "is-active" : ""}`} />
        </div>

        {/* Column 3: Automated Actions */}
        <div className="ah-node-stack ah-node-stack--out">
          {OUTPUTS.map((item, index) => (
            <motion.div
              key={item.id}
              className={`ah-node ah-node--output ${outputActive[index] ? "is-active" : ""}`}
              initial={reduced ? false : { opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: 0.14 + index * 0.08 }}
            >
              <span className="ah-node-port ah-node-port--out" aria-hidden="true" />
              <span className="ah-node-icon ah-node-icon--blue">
                <AgentIcon name={item.icon} />
              </span>
              <span className="ah-node-text">
                <strong>{item.title}</strong>
                <small>{item.detail}</small>
              </span>
              <span className="ah-node-state" aria-label={outputActive[index] ? "Completed" : "Pending"}>
                {outputActive[index] ? "✓" : "·"}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="ah-bottom">
        <div className="ah-stage-list" aria-label="Workflow stages">
          {STAGES.map((item, index) => {
            const isDone = stage > index || isComplete;
            const isCurrent = stage === index && !isComplete;
            return (
              <div
                key={item.short}
                className={`ah-stage ${stage >= index ? "is-reached" : ""} ${isDone ? "is-done" : ""} ${isCurrent ? "is-current" : ""}`}
              >
                <span className="ah-stage-index">{isDone ? "✓" : `0${index + 1}`}</span>
                <span className="ah-stage-label">{item.short}</span>
              </div>
            );
          })}
        </div>

        <div className={`ah-result-card ${isComplete ? "is-done" : ""}`}>
          <span className="ah-result-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="m5 12.5 4.2 4.2L19.5 6.5" />
            </svg>
          </span>
          <span className="ah-result-copy">
            <strong>{isComplete ? "Lead converted into action" : "Automation in progress"}</strong>
            <small>{isComplete ? "Meeting · CRM · Follow-up — completed" : "Coordinating channels, decisions and actions"}</small>
          </span>
          <span className={`ah-result-badge ${isComplete ? "is-done" : ""}`}>
            {isComplete ? "COMPLETE" : `${progress}%`}
          </span>
        </div>
      </div>

      <div className="ah-footnote">
        <span className="ah-demo-dot" aria-hidden="true" />
        Illustrative simulation · Not connected to a live calendar, CRM or messaging account
      </div>
    </section>
  );
}

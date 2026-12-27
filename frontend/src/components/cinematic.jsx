import { useEffect, useRef, useState } from 'react';


const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Original AI core: rotating HUD rings, pulsing orb, energy cube, orbiting particles. */
export function AiCore({ small = false, label = 'Animated Zelo AI core' }) {
  return (
    <div className={`ai-core${small ? ' ai-core--sm' : ''}`} role="img" aria-label={label}>
      <svg viewBox="0 0 400 400" aria-hidden="true">
        <defs>
          <radialGradient id="coreGrad" cx="38%" cy="32%" r="80%">
            <stop offset="0%" stopColor="#FFB59B" />
            <stop offset="45%" stopColor="#FF4D00" />
            <stop offset="100%" stopColor="#7A2400" />
          </radialGradient>
        </defs>
        <circle className="core-ring core-ring--c" cx="200" cy="200" r="188" />
        <circle className="core-ring core-ring--a" cx="200" cy="200" r="162" />
        <circle className="core-ring core-ring--b" cx="200" cy="200" r="132" />
        <g>
          <circle className="core-orbit" r="7">
            <animateMotion dur="9s" repeatCount="indefinite" path="M200,38 a162,162 0 1,1 -0.1,0" />
          </circle>
          <circle className="core-orbit core-orbit--blue" r="5.5">
            <animateMotion dur="7s" repeatCount="indefinite" path="M200,68 a132,132 0 1,0 0.1,0" />
          </circle>
          <circle className="core-orbit" r="4">
            <animateMotion dur="13s" repeatCount="indefinite" path="M200,12 a188,188 0 1,1 -0.1,0" />
          </circle>
        </g>
        <polygon className="core-cube" points="200,108 280,154 280,246 200,292 120,246 120,154" />
        <polyline className="core-cube" points="120,154 200,200 280,154" fill="none" />
        <line className="core-cube" x1="200" y1="200" x2="200" y2="292" />
        <circle className="core-orb" cx="200" cy="200" r="46" />
      </svg>
    </div>
  );
}

export function EnergyCube({ blue = false }) {
  return (
    <div className="energy-cube" aria-hidden="true">
      <svg viewBox="0 0 64 64">
        <polygon className={`cube-face${blue ? ' cube-face--blue' : ''}`} points="32,4 58,18 32,32 6,18" />
        <polygon className={`cube-face${blue ? ' cube-face--blue' : ''}`} points="6,18 32,32 32,60 6,46" opacity=".75" />
        <polygon className={`cube-face${blue ? ' cube-face--blue' : ''}`} points="58,18 32,32 32,60 58,46" opacity=".5" />
      </svg>
    </div>
  );
}

/* Capped particle swarm; pauses offscreen / hidden tab; off for reduced motion. */
export function ParticleCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    if (reducedMotion()) return undefined;
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    let raf = 0; let running = true; let w = 0; let h = 0; let parts = [];
    const resize = () => {
      const r = canvas.parentElement.getBoundingClientRect();
      w = canvas.width = Math.min(r.width, 1600);
      h = canvas.height = Math.min(r.height, 1000);
      const n = Math.min(70, Math.max(24, Math.floor(w / 18)));
      parts = Array.from({ length: n }, (_, i) => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
        r: 1 + Math.random() * 2.2, blue: i % 3 === 0,
      }));
    };
    const tick = () => {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.blue ? 'rgba(47,91,255,.65)' : 'rgba(255,77,0,.65)';
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    resize(); tick();
    const io = new IntersectionObserver(([e]) => {
      const was = running; running = e.isIntersecting && !document.hidden;
      if (running && !was) tick(); if (!running) cancelAnimationFrame(raf);
    });
    io.observe(canvas);
    const onVis = () => { running = !document.hidden; if (running) tick(); else cancelAnimationFrame(raf); };
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('resize', resize);
    return () => { running = false; cancelAnimationFrame(raf); io.disconnect(); document.removeEventListener('visibilitychange', onVis); window.removeEventListener('resize', resize); };
  }, []);
  return <canvas ref={ref} className="hero-canvas" aria-hidden="true" />;
}

/* Fast, skippable, once-per-session preloader (core assemble). */
export function Preloader() {
  const [show, setShow] = useState(() => {
    try { return !reducedMotion() && !sessionStorage.getItem('zelo-preloaded'); } catch { return false; }
  });
  useEffect(() => {
    if (!show) return undefined;
    try { sessionStorage.setItem('zelo-preloaded', '1'); } catch { /* private mode */ }
    const t = setTimeout(() => setShow(false), 1450);
    return () => clearTimeout(t);
  }, [show]);
  if (!show) return null;
  return (
    <div className="preloader" role="button" tabIndex={0} aria-label="Skip intro"
      onClick={() => setShow(false)} onKeyDown={() => setShow(false)}>
      <AiCore small label="Zelo core assembling" />
      <p>Zelo core · assembling — tap to skip</p>
    </div>
  );
}

/* Count-up preserving suffix/prefix of existing stat strings e.g. 50+, 3.4×, 98%. */
export function CountUp({ value }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(value);
  useEffect(() => {
    if (reducedMotion()) return undefined;
    const m = String(value).match(/^([\d.]+)(.*)$/);
    if (!m) return undefined;
    const target = parseFloat(m[1]); const suffix = m[2];
    const decimals = (m[1].split('.')[1] || '').length;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - start) / 1400);
        setDisplay(`${(target * (1 - (1 - t) ** 3)).toFixed(decimals)}${suffix}`);
        if (t < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.4 });
    if (ref.current) io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  return <b ref={ref}>{display}</b>;
}

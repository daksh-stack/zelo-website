import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { AiCore, Preloader } from './cinematic';
import { useCinematicMotion } from './motion';
import { CONTACT_EMAIL } from '../data/siteData';

const NAV = [
  // ['/work', 'Work'],
  ['/services', 'Services'],
  ['/demo', 'Live Demo'],
  ['/about', 'About'],
  ['/insights', 'Insights'],
];

export function SiteLayout() {
  const [theme, setTheme] = useState(() =>
    typeof document !== 'undefined' && document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('zelo-theme', next); } catch { /* private mode */ }
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#050607' : '#FAF9F6');
  };
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const { pathname } = useLocation();
  useCinematicMotion(pathname);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  return (
    <>
      <Preloader />
      <div key={pathname} className="page-sweep" aria-hidden="true" />
      <div className="progress-bar" style={{ width: `${progress}%` }} aria-hidden="true" />
      <header className="site-nav">
        <div className="nav-inner">
          <Link to="/" className="wordmark" aria-label="ZeloAI home">zeloai<span className="dot">.</span></Link>
          <nav className="nav-links" aria-label="Primary">
            {NAV.map(([to, label]) => (
              <NavLink key={to} to={to} className={({ isActive }) => (isActive ? 'active' : '')}>{label}</NavLink>
            ))}
            <Link to="/contact" className="nav-cta">Book Free Audit ↗</Link>
          </nav>
          <div className="nav-actions">
            <button className="theme-toggle" onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              aria-pressed={theme === 'dark'} title={theme === 'dark' ? 'Light theme' : 'Dark theme'}>
              {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
            </button>
            <button className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        <nav className={`mobile-menu${open ? ' open' : ''}`} aria-label="Mobile">
          {NAV.map(([to, label]) => <NavLink key={to} to={to} onClick={() => setOpen(false)}>{label}</NavLink>)}
          <NavLink to="/contact" onClick={() => setOpen(false)}>Book Free Audit ↗</NavLink>
        </nav>
      </header>

      <main><Outlet /></main>

      <footer className="site-footer">
        <div className="site-wrap">
          <div className="footer-grid">
            <div>
              <Link to="/" className="wordmark">zeloai<span className="dot">.</span></Link>
              <p style={{ color: 'var(--muted)', maxWidth: 360, margin: '16px 0 22px' }}>
                ZeloAI — AI automation company based in Indore, India. Custom AI agents, websites, and Meta ad lead systems built around your business.
              </p>
              <Link to="/contact" className="btn btn-primary btn-sm">Book a Free Audit ↗</Link>
            </div>
            <div>
              <h4>Explore</h4>
              <Link to="/work">Our Work</Link>
              <Link to="/services">What We Do</Link>
              <Link to="/demo">Live Demo</Link>
              <Link to="/about">About</Link>
              <Link to="/insights">Insights</Link>
              <Link to="/locations/indore">Indore</Link>
            </div>
            <div>
              <h4>Get in Touch</h4>
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              <a href="https://github.com/daksh-stack" target="_blank" rel="noreferrer">GitHub</a>
              <Link to="/privacy">Privacy Policy</Link>
              <Link to="/terms">Terms of Use</Link>
            </div>
          </div>
          <div className="footer-wordmark" aria-hidden="true">zeloai<span className="dot">.</span></div>
          <div className="footer-bottom">
            <span>© 2026 ZeloAI. All rights reserved.</span>
            <span className="systems-online"><i aria-hidden="true" />Systems online</span>
            <span>Indore, Madhya Pradesh, India</span>
          </div>
        </div>
      </footer>
    </>
  );
}

export function Reveal({ children, delay = 0 }) {
  return <div className="reveal" style={{ animationDelay: `${delay}s` }}>{children}</div>;
}

export function CtaBand() {
  return (
    <div className="cta-band">
      <div className="cta-core"><AiCore small /></div>
      <p className="site-eyebrow">Free 30-Minute Call</p>
      <h2>Ready to Put Your Busywork on Autopilot?</h2>
      <p>Book a free 30-minute call. We’ll look at how your business runs today and show you what we can build to automate it.</p>
      <div className="site-cta-row" style={{ justifyContent: 'center' }}>
        <Link className="btn btn-primary" to="/contact">Book Your Free Audit →</Link>
        <Link className="btn btn-ghost" to="/demo">Try Live Demo ↗</Link>
      </div>
    </div>
  );
}

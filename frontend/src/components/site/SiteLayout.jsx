import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { ArrowRight, Menu, Plus, X } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import '../../styles/site.css';

export function Reveal({ children, delay = 0 }) {
  const reduce = useReducedMotion();
  if (reduce) return <>{children}</>;
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

export function FaqList({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq">
      {items.map(([q, a], i) => (
        <div key={q} className={`faq-item${open === i ? ' open' : ''}`}>
          <button
            type="button"
            className="faq-q"
            aria-expanded={open === i}
            onClick={() => setOpen(open === i ? -1 : i)}
          >
            {q}
            <Plus size={19} aria-hidden="true" />
          </button>
          {open === i && <p className="faq-a">{a}</p>}
        </div>
      ))}
    </div>
  );
}

export function CtaBand({ title = 'Ready to put your busywork on autopilot?', text = 'Book a free 30-minute call. We will look at how your business runs today and show you what we can build to automate it.' }) {
  return (
    <Reveal>
      <div className="cta-band">
        <p className="site-eyebrow">Free 30-minute call</p>
        <h2>{title}</h2>
        <p>{text}</p>
        <div className="site-cta-row">
          <Link className="btn btn-primary" to="/contact">Book a free call <ArrowRight size={17} /></Link>
          <Link className="btn btn-ghost" to="/services">Explore services</Link>
        </div>
      </div>
    </Reveal>
  );
}

const NAV = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/services', 'Services'],
  ['/work', 'Work'],
  ['/insights', 'Insights'],
  ['/contact', 'Contact'],
];

export function SiteLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
  }
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);

  return (
    <div className="site">
      <header className="site-header">
        <div className="site-wrap">
          <nav className="site-nav" aria-label="Main navigation">
            <Link to="/" className="site-logo" aria-label="Zelo home">
              <span className="site-logo-mark" aria-hidden="true">Z</span>
              Zelo<small>AI</small>
            </Link>
            <div className="site-links">
              {NAV.map(([to, label]) => (
                <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => (isActive ? 'active' : '')}>
                  {label}
                </NavLink>
              ))}
            </div>
            <div className="site-nav-cta">
              <Link className="site-signin" to="/login">Sign in</Link>
              <Link className="btn btn-primary btn-sm" to="/contact">Book a free call</Link>
            </div>
            <button
              type="button"
              className="site-burger"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </nav>
          {menuOpen && (
            <div className="site-mobile">
              {NAV.map(([to, label]) => (
                <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => (isActive ? 'active' : '')}>
                  {label}
                </NavLink>
              ))}
              <NavLink to="/login">Sign in to the platform</NavLink>
              <Link className="btn btn-primary" to="/contact">Book a free call</Link>
            </div>
          )}
        </div>
      </header>

      <main className="site-main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="site-wrap">
          <div className="footer-grid">
            <div>
              <Link to="/" className="site-logo" aria-label="Zelo home">
                <span className="site-logo-mark" aria-hidden="true">Z</span>
                Zelo<small>AI</small>
              </Link>
              <p>AI agents, apps and ad engines that turn clicks into booked clients — built around how your business already works.</p>
            </div>
            <nav aria-label="Company">
              <h4>Company</h4>
              <ul>
                <li><Link to="/about">About Zelo</Link></li>
                <li><Link to="/work">Selected work</Link></li>
                <li><Link to="/insights">Insights</Link></li>
                <li><Link to="/contact">Contact</Link></li>
                <li><Link to="/login">Platform sign in</Link></li>
              </ul>
            </nav>
            <nav aria-label="Services">
              <h4>Services</h4>
              <ul>
                <li><Link to="/services/ai-automation">AI Automation</Link></li>
                <li><Link to="/services/websites-apps">Websites &amp; Apps</Link></li>
                <li><Link to="/services/meta-ads">Instagram &amp; Facebook Ads</Link></li>
                <li><Link to="/services">All services</Link></li>
              </ul>
            </nav>
            <nav aria-label="Legal">
              <h4>Legal</h4>
              <ul>
                <li><Link to="/privacy">Privacy Policy</Link></li>
                <li><Link to="/terms">Terms of Use</Link></li>
              </ul>
            </nav>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Zelo. All rights reserved.</span>
            <span>AI agents • Web &amp; apps • Meta lead systems</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

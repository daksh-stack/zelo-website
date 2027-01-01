import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { SiteLayout } from './components/SiteLayout';
import { usePageMeta } from './components/usePageMeta';

const Home = lazy(() => import('./pages/Home').then((m) => ({ default: m.Home })));
const About = lazy(() => import('./pages/About').then((m) => ({ default: m.About })));
const Services = lazy(() => import('./pages/Services').then((m) => ({ default: m.Services })));
const ServiceDetail = lazy(() =>
  import('./pages/Services').then((m) => ({ default: m.ServiceDetail })),
);
const Work = lazy(() => import('./pages/Work').then((m) => ({ default: m.Work })));
const WorkDetail = lazy(() => import('./pages/Work').then((m) => ({ default: m.WorkDetail })));
const Insights = lazy(() => import('./pages/Insights').then((m) => ({ default: m.Insights })));
const InsightDetail = lazy(() =>
  import('./pages/Insights').then((m) => ({ default: m.InsightDetail })),
);
const Contact = lazy(() => import('./pages/Contact').then((m) => ({ default: m.Contact })));
const Indore = lazy(() => import('./pages/Indore').then((m) => ({ default: m.Indore })));
const Demo = lazy(() => import('./pages/Demo').then((m) => ({ default: m.Demo || m.default })));
const Privacy = lazy(() => import('./pages/Legal').then((m) => ({ default: m.Privacy })));
const Terms = lazy(() => import('./pages/Legal').then((m) => ({ default: m.Terms })));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function NotFound() {
  usePageMeta('Page not found — ZeloAI', 'The page you are looking for does not exist.', '/404');
  return (
    <section className="page-hero signal-lost">
      <div className="site-wrap">
        <p className="site-eyebrow">Signal lost · 404</p>
        <div className="signal-code" aria-hidden="true">404</div>
        <h1 style={{ maxWidth: 720 }}>This page does not exist.</h1>
        <p className="site-lede">
          The link may be old or mistyped. Head back home, or explore what ZeloAI builds for service
          businesses.
        </p>
        <div className="site-cta-row" style={{ marginTop: 30 }}>
          <Link className="btn btn-primary" to="/">Back to home</Link>
          <Link className="btn btn-ghost" to="/services">Explore services</Link>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Analytics />
      <Suspense fallback={<div className="site-wrap" style={{ padding: '120px 24px' }}>Loading…</div>}>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:slug" element={<ServiceDetail />} />
            <Route path="/work" element={<Work />} />
            <Route path="/work/:slug" element={<WorkDetail />} />
            <Route path="/insights" element={<Insights />} />
            <Route path="/insights/:slug" element={<InsightDetail />} />
            <Route path="/locations/indore" element={<Indore />} />
            <Route path="/demo" element={<Demo />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/404" element={<NotFound />} />
            <Route path="*" element={<Navigate to="/404" replace />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

import { useEffect } from 'react';
/* gsap + lenis are dynamic-imported below so they stay out of the main bundle. */

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Lenis smooth scroll + GSAP ScrollTrigger reveals. No pinning; mobile/reduced = light. */
export function useCinematicMotion(pathname) {
  useEffect(() => {
    if (reducedMotion()) return undefined;
    let cancelled = false;
    let cleanup = () => {};
    (async () => {
    const [{ default: gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
      import('gsap'), import('gsap/ScrollTrigger'), import('lenis'),
    ]);
    if (cancelled) return;
    gsap.registerPlugin(ScrollTrigger);
    const mobile = window.matchMedia('(max-width: 767px)').matches;
    let lenis = null; let rafFn = null;
    if (!mobile) {
      lenis = new Lenis({ duration: 1.05, smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      rafFn = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(rafFn);
      gsap.ticker.lagSmoothing(0);
    }
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.hero-line > span, [data-hero-reveal]').forEach((el, i) => {
        gsap.from(el, { yPercent: 110, opacity: 0, duration: 0.85, delay: 0.08 * i, ease: 'power3.out' });
      });
      const targets = gsap.utils.toArray(
        '[data-reveal], .site-head, .card, .step, .stat, .case, .pillar, .faq, .mock, .timeline-step, .page-hero .site-wrap > *',
      );
      targets.forEach((el) => {
        gsap.from(el, {
          y: mobile ? 18 : 34, opacity: 0, duration: 0.7, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          onStart: () => el.classList.add('ignite'),
        });
      });
    });
    const t = setTimeout(() => ScrollTrigger.refresh(), 350);
    cleanup = () => {
      clearTimeout(t); ctx.revert();
      if (rafFn) gsap.ticker.remove(rafFn);
      if (lenis) lenis.destroy();
    };
    })();
    return () => { cancelled = true; cleanup(); };
  }, [pathname]);

  /* Hover tilt + glow tracking for HUD cards (desktop pointer only). */
  useEffect(() => {
    if (reducedMotion() || !window.matchMedia('(hover: hover) and (min-width: 768px)').matches) return undefined;
    const onMove = (e) => {
      const card = e.target.closest?.('[data-tilt]');
      document.querySelectorAll('[data-tilt]').forEach((c) => {
        if (c !== card) c.style.transform = '';
      });
      if (!card) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width; const y = (e.clientY - r.top) / r.height;
      card.style.setProperty('--mx', `${x * 100}%`);
      card.style.setProperty('--my', `${y * 100}%`);
      card.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 7}deg) rotateY(${(x - 0.5) * 7}deg) translateY(-4px)`;
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    return () => document.removeEventListener('pointermove', onMove);
  }, []);
}

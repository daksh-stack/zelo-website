/* GA4 — env-gated. Set VITE_GA4_ID (e.g. G-XXXXXXXXXX) in Vercel to enable.
   No ID is hardcoded; without it this is a no-op. */
const GA4_ID = import.meta.env.VITE_GA4_ID;

export function initAnalytics() {
  if (!GA4_ID || typeof window === 'undefined') return;
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`;
  document.head.appendChild(script);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA4_ID);
}

export function trackEvent(name, params = {}) {
  if (typeof window !== 'undefined' && window.gtag) window.gtag('event', name, params);
}

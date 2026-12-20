import { useEffect } from 'react';

export function usePageMeta(title, description, path, schema) {
  useEffect(() => {
    document.title = title;
    const set = (selector, attr, value) => {
      let el = document.head.querySelector(selector);
      if (!el) {
        el = document.createElement(selector.startsWith('link') ? 'link' : 'meta');
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
      return el;
    };
    set('meta[name="description"]', 'content', description).setAttribute('name', 'description');
    set('meta[property="og:title"]', 'content', title).setAttribute('property', 'og:title');
    set('meta[property="og:description"]', 'content', description).setAttribute('property', 'og:description');
    set('meta[property="og:url"]', 'content', `https://www.zelo.co.in${path}`).setAttribute('property', 'og:url');
    set('meta[name="twitter:title"]', 'content', title).setAttribute('name', 'twitter:title');
    set('meta[name="twitter:description"]', 'content', description).setAttribute('name', 'twitter:description');
    if (schema) {
      let ld = document.head.querySelector('#page-schema');
      if (!ld) { ld = document.createElement('script'); ld.id = 'page-schema'; ld.type = 'application/ld+json'; document.head.appendChild(ld); }
      ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': schema });
    }
    const canonical = set('link[rel="canonical"]', 'href', `https://www.zelo.co.in${path}`);
    canonical.setAttribute('rel', 'canonical');
  }, [title, description, path, schema]);
}


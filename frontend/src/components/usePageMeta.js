import { useEffect } from 'react';

export function usePageMeta(title, description, path) {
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
    set('meta[property="og:url"]', 'content', `https://zelo.co.in${path}`).setAttribute('property', 'og:url');
    const canonical = set('link[rel="canonical"]', 'href', `https://zelo.co.in${path}`);
    canonical.setAttribute('rel', 'canonical');
  }, [title, description, path]);
}


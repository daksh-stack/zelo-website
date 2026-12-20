/* Build-time prerendering for the Vite SPA.
   For every route in src/data/seo.js, writes dist/<route>/index.html with
   unique title/description/canonical/OG/Twitter/JSON-LD and crawlable
   fallback content inside #root (React replaces it on load).
   Also regenerates dist/sitemap.xml from the route registry. */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROUTES, SITE, orgSchema, websiteSchema } from '../src/data/seo.js';

const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(root, '..', 'dist');
const template = await readFile(path.join(dist, 'index.html'), 'utf8');

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function renderRoute(route) {
  const url = `${SITE.url}${route.path === '/' ? '/' : route.path}`;
  const graph = [orgSchema, websiteSchema, ...(route.schema || [])];
  const jsonLd = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  let html = template;
  html = html.replace(/<title>.*?<\/title>/, `<title>${esc(route.title)}</title>`);
  html = html.replace(
    /<meta name="description" content="[^"]*" \/>/,
    `<meta name="description" content="${esc(route.description)}" />`,
  );
  html = html.replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`);
  html = html.replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(route.title)}" />`);
  html = html.replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(route.description)}" />`);
  html = html.replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`);
  html = html.replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${esc(route.title)}" />`);
  html = html.replace(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${esc(route.description)}" />`);
  html = html.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">${jsonLd}</script>`,
  );
  const links = (route.links || [])
    .map(([href, label]) => `<li><a href="${href}">${esc(label)}</a></li>`)
    .join('');
  const fallback =
    `<div class="prerender-fallback" style="max-width:860px;margin:0 auto;padding:48px 24px;font-family:Inter,system-ui,sans-serif;color:#111827">` +
    `<p><a href="/">zeloai.</a></p><h1>${esc(route.h1)}</h1><p>${esc(route.summary)}</p>` +
    (links ? `<nav aria-label="Related pages"><ul>${links}</ul></nav>` : '') +
    `<p><a href="/contact">Book a free audit</a> · <a href="mailto:${SITE.email}">${SITE.email}</a></p></div>`;
  html = html.replace('<div id="root"></div>', `<div id="root">${fallback}</div>`);
  return html;
}

for (const route of ROUTES) {
  const html = renderRoute(route);
  if (route.path === '/') {
    await writeFile(path.join(dist, 'index.html'), html);
  } else {
    const dir = path.join(dist, route.path);
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, 'index.html'), html);
  }
}

const today = new Date().toISOString().slice(0, 10);
const sitemap =
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  ROUTES.map(
    (r) =>
      `  <url><loc>${SITE.url}${r.path === '/' ? '/' : r.path}</loc><lastmod>${r.lastmod || today}</lastmod><priority>${r.priority || '0.5'}</priority></url>`,
  ).join('\n') +
  `\n</urlset>\n`;
await writeFile(path.join(dist, 'sitemap.xml'), sitemap);
console.log(`Prerendered ${ROUTES.length} routes + sitemap.xml`);

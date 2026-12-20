/* SEO QC: validates prerendered dist pages.
   Checks unique title/description, canonical, single H1, OG tags,
   JSON-LD parses, internal links present, sitemap coverage. */
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROUTES, SITE } from '../src/data/seo.js';

const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(root, '..', 'dist');
const errors = [];
const titles = new Map();
const descriptions = new Map();

const sitemap = await readFile(path.join(dist, 'sitemap.xml'), 'utf8').catch(() => '');

for (const route of ROUTES) {
  const file = route.path === '/' ? path.join(dist, 'index.html') : path.join(dist, route.path, 'index.html');
  let html;
  try {
    html = await readFile(file, 'utf8');
  } catch {
    errors.push(`${route.path}: prerendered file missing (${file})`);
    continue;
  }
  const title = html.match(/<title>(.*?)<\/title>/)?.[1] || '';
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] || '';
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1] || '';
  const h1s = (html.match(/<h1[ >]/g) || []).length;
  if (!title) errors.push(`${route.path}: missing title`);
  if (titles.has(title)) errors.push(`${route.path}: duplicate title with ${titles.get(title)}`);
  titles.set(title, route.path);
  if (!desc || desc.length < 50) errors.push(`${route.path}: description missing/too short`);
  if (descriptions.has(desc)) errors.push(`${route.path}: duplicate description with ${descriptions.get(desc)}`);
  descriptions.set(desc, route.path);
  const expectedCanonical = `${SITE.url}${route.path === '/' ? '/' : route.path}`;
  if (canonical !== expectedCanonical) errors.push(`${route.path}: canonical ${canonical} != ${expectedCanonical}`);
  if (h1s !== 1) errors.push(`${route.path}: expected 1 prerendered H1, found ${h1s}`);
  for (const tag of ['og:title', 'og:description', 'og:url', 'og:image', 'twitter:card']) {
    if (!html.includes(tag)) errors.push(`${route.path}: missing ${tag}`);
  }
  const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
  try {
    const parsed = JSON.parse(ld);
    if (!parsed['@graph']?.length) errors.push(`${route.path}: JSON-LD graph empty`);
  } catch {
    errors.push(`${route.path}: JSON-LD does not parse`);
  }
  if (!/<a href="\//.test(html)) errors.push(`${route.path}: no internal links in prerendered HTML`);
  if (!sitemap.includes(`<loc>${expectedCanonical}</loc>`)) errors.push(`${route.path}: missing from sitemap.xml`);
  if (/noindex/i.test(html)) errors.push(`${route.path}: accidental noindex`);
}

if (errors.length) {
  console.error(`SEO check FAILED (${errors.length}):\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log(`SEO check passed: ${ROUTES.length} routes, unique titles/descriptions, canonicals, H1s, OG, JSON-LD, sitemap coverage.`);

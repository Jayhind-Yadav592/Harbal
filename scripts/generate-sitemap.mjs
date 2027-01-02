import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const CATALOG_PATH = path.join(ROOT, 'src', 'config', 'catalogData.ts');
const PUBLIC_DIR = path.join(ROOT, 'public');
const SITEMAP_OUT = path.join(PUBLIC_DIR, 'sitemap.xml');
const ROBOTS_OUT = path.join(PUBLIC_DIR, 'robots.txt');

// Separation between local development URL and future production domain (VITE_SITE_URL)
const BASE_URL = (process.env.VITE_SITE_URL || 'http://127.0.0.1:8013/herbal').replace(/\/+$/, '');
const BASE_PATH = (() => {
  try {
    const p = new URL(BASE_URL).pathname.replace(/\/+$/, '');
    return p === '/' ? '' : p;
  } catch {
    return '';
  }
})();
const TODAY = new Date().toISOString().slice(0, 10);

const STATIC_ROUTES = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/products', priority: '0.9', changefreq: 'weekly' },
  { path: '/ingredients', priority: '0.8', changefreq: 'monthly' },
  { path: '/about', priority: '0.7', changefreq: 'monthly' },
  { path: '/contact', priority: '0.7', changefreq: 'monthly' },
  { path: '/legal/terms', priority: '0.3', changefreq: 'yearly' },
  { path: '/legal/privacy', priority: '0.3', changefreq: 'yearly' },
];

const catalogSource = fs.readFileSync(CATALOG_PATH, 'utf8');

const categoryMatches = [
  ...catalogSource.matchAll(
    /id:\s*'([a-z0-9-]+)'\s*,\s*\r?\n\s*code:\s*'[0-9]+'/g
  ),
];
const categoryIds = [...new Set(categoryMatches.map((m) => m[1]))];

const productSlugMatches = [
  ...catalogSource.matchAll(/makeItem\(\s*'([a-z0-9-]+)'/g),
];
const productSlugs = [...new Set(productSlugMatches.map((m) => m[1]))];

const urls = [
  ...STATIC_ROUTES.map((r) => ({
    loc: `${BASE_URL}${r.path}`,
    lastmod: TODAY,
    changefreq: r.changefreq,
    priority: r.priority,
  })),
  ...categoryIds.map((id) => ({
    loc: `${BASE_URL}/products/category/${id}`,
    lastmod: TODAY,
    changefreq: 'weekly',
    priority: '0.8',
  })),
  ...productSlugs.map((slug) => ({
    loc: `${BASE_URL}/products/${slug}`,
    lastmod: TODAY,
    changefreq: 'weekly',
    priority: '0.8',
  })),
];

const xmlLines = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map(
    (u) =>
      `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
  ),
  '</urlset>',
  '',
];

fs.mkdirSync(PUBLIC_DIR, { recursive: true });
fs.writeFileSync(SITEMAP_OUT, xmlLines.join('\n'), 'utf8');

const robotsContent = `# Robots directives for VANMOOL Herbal (${BASE_URL})
User-agent: *
Allow: ${BASE_PATH || '/'}
Disallow: ${BASE_PATH}/tokens
Disallow: ${BASE_PATH}/404

Sitemap: ${BASE_URL}/sitemap.xml
`;
fs.writeFileSync(ROBOTS_OUT, robotsContent, 'utf8');

console.log(
  `Generated sitemap.xml (${urls.length} URLs: ${STATIC_ROUTES.length} static, ${categoryIds.length} categories, ${productSlugs.length} products) and robots.txt for ${BASE_URL}`
);

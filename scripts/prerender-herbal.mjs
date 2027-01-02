import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build as viteBuild } from 'vite';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const SSR_DIR = path.join(ROOT, 'dist-ssr');
const INDEX_HTML_PATH = path.join(DIST_DIR, 'index.html');

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function safeJsonLd(obj) {
  return JSON.stringify(obj)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

function routeToOutputFile(routePath) {
  const clean = routePath.replace(/^\/+|\/+$/g, '');
  if (!clean) {
    return path.join(DIST_DIR, 'index.html');
  }
  return path.join(DIST_DIR, `${clean}.html`);
}

function buildHtmlForRoute(templateHtml, appHtml, head) {
  if (!head) {
    throw new Error('Missing SeoHead payload during SSR render');
  }

  let html = templateHtml;

  // Replace generic fallback <title>, description, robots, and og:type cleanly.
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(head.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta name="description" content="${escapeHtml(head.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="robots"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta name="robots" content="${escapeHtml(head.robots)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta property="og:type" content="${escapeHtml(head.ogType)}" />`
  );

  const schemaScripts = (head.schemas || [])
    .map(
      (obj) =>
        `    <script type="application/ld+json" data-seo-jsonld="true">${safeJsonLd(obj)}</script>`
    )
    .join('\n');

  const extraHeadTags = [
    `    <link rel="canonical" href="${escapeHtml(head.canonicalUrl)}" />`,
    `    <meta property="og:title" content="${escapeHtml(head.title)}" />`,
    `    <meta property="og:description" content="${escapeHtml(head.description)}" />`,
    `    <meta property="og:url" content="${escapeHtml(head.canonicalUrl)}" />`,
    `    <meta property="og:image" content="${escapeHtml(head.ogImage)}" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${escapeHtml(head.title)}" />`,
    `    <meta name="twitter:description" content="${escapeHtml(head.description)}" />`,
    `    <meta name="twitter:image" content="${escapeHtml(head.ogImage)}" />`,
    schemaScripts,
  ]
    .filter(Boolean)
    .join('\n');

  html = html.replace('  </head>', `${extraHeadTags}\n  </head>`);
  html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  return html;
}

async function main() {
  if (!fs.existsSync(INDEX_HTML_PATH)) {
    throw new Error(`Expected Vite client build at ${INDEX_HTML_PATH}. Run "vite build" first.`);
  }

  const templateHtml = fs.readFileSync(INDEX_HTML_PATH, 'utf8');

  // Build temporary SSR bundle using the same Vite alias/asset resolution and BASE_URL (/herbal/).
  await viteBuild({
    logLevel: 'warn',
    build: {
      ssr: 'src/entry-server.tsx',
      outDir: 'dist-ssr',
      emptyOutDir: true,
    },
  });

  const ssrEntryPath = path.join(SSR_DIR, 'entry-server.js');
  const { getAllPrerenderRoutes, renderRoute } = await import(pathToFileURL(ssrEntryPath).href);
  const routes = getAllPrerenderRoutes();

  const seenTitles = new Map();
  let written = 0;

  for (const routePath of routes) {
    const { appHtml, head } = renderRoute(routePath);
    if (!appHtml || !appHtml.includes('<h1')) {
      throw new Error(`Prerender check failed: missing H1 or empty HTML for route "${routePath}"`);
    }
    if (!head?.canonicalUrl || !head?.title || !head?.description) {
      throw new Error(`Prerender check failed: missing head metadata for route "${routePath}"`);
    }

    const prevRoute = seenTitles.get(head.title);
    if (prevRoute) {
      throw new Error(`Duplicate <title> "${head.title}" on "${routePath}" (already on "${prevRoute}")`);
    }
    seenTitles.set(head.title, routePath);

    const outHtml = buildHtmlForRoute(templateHtml, appHtml, head);
    const outFile = routeToOutputFile(routePath);
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, outHtml, 'utf8');
    written += 1;
  }

  fs.rmSync(SSR_DIR, { recursive: true, force: true });
  console.log(`Prerendered ${written} static HTML route files into ${DIST_DIR}`);
}

main().catch((err) => {
  try {
    fs.rmSync(SSR_DIR, { recursive: true, force: true });
  } catch {
    // ignore cleanup error
  }
  console.error(err);
  process.exit(1);
});

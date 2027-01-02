import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppShell, getRouterBasename } from './App';
import { CATALOG_PRODUCTS, PRODUCT_CATEGORIES } from './config/catalogData';
import { SsrHeadProvider, type SsrHeadCollector, type SsrHeadPayload } from './components/seo/SsrHeadContext';

export interface PrerenderResult {
  appHtml: string;
  head: SsrHeadPayload | null;
}

export function getAllPrerenderRoutes(): string[] {
  const staticRoutes = [
    '/',
    '/products',
    '/ingredients',
    '/about',
    '/contact',
    '/legal/terms',
    '/legal/privacy',
    '/thank-you',
    '/tokens',
    '/404',
  ];
  const categoryRoutes = PRODUCT_CATEGORIES.map((c) => `/products/category/${c.id}`);
  const productRoutes = CATALOG_PRODUCTS.map((p) => `/products/${p.slug}`);
  return [...staticRoutes, ...categoryRoutes, ...productRoutes];
}

export function renderRoute(routePath: string): PrerenderResult {
  const collector: SsrHeadCollector = { head: null };
  const basename = getRouterBasename();
  const normalizedPath = routePath.startsWith('/') ? routePath : `/${routePath}`;
  const location = basename
    ? normalizedPath === '/'
      ? `${basename}/`
      : `${basename}${normalizedPath}`
    : normalizedPath;

  const appHtml = renderToString(
    <StrictMode>
      <SsrHeadProvider collector={collector}>
        <StaticRouter basename={basename} location={location}>
          <AppShell scrollToTop={false} />
        </StaticRouter>
      </SsrHeadProvider>
    </StrictMode>
  );

  return { appHtml, head: collector.head };
}

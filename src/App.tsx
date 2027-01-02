import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { PageShell, ThemeProvider, type DesignSystemTheme } from './design-system';
import { defaultSiteConfig } from './config/siteConfig';
import { I18nProvider } from './i18n/I18nContext';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { TokensPreviewPage } from './pages/TokensPreviewPage';
import {
  IngredientsPage,
  LegalPage,
  NotFoundPage,
  ProductDetailPage,
  ProductsPage,
  ThankYouPage,
} from './pages/SubPages';
import './App.css';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

const HERBA_THEME: DesignSystemTheme = {
  id: 'herba-default',
  name: 'Herba Botanical (Reference)',
  tokens: {},
};

const EXAMPLE_ALT_THEME: DesignSystemTheme = {
  id: 'oceanic-clinical',
  name: 'Alternate Client Theme (Reusability Demo)',
  tokens: {
    colors: {
      bgPrimary: '#ffffff',
      bgSecondary: '#f1f5f9',
      bgInverse: '#0f172a',
      accentPrimary: '#38bdf8',
      accentPrimaryHover: '#0ea5e9',
      accentPrimaryContrast: '#0f172a',
      accentSecondary: '#1e3a8a',
      accentSecondaryHover: '#172554',
      borderSubtle: '#cbd5e1',
    },
  },
};

const AVAILABLE_THEMES: DesignSystemTheme[] = [HERBA_THEME, EXAMPLE_ALT_THEME];

export function AppShell({ scrollToTop = true }: { scrollToTop?: boolean }) {
  const [themeId, setThemeId] = useState<string>(HERBA_THEME.id);
  const activeTheme =
    AVAILABLE_THEMES.find((candidate) => candidate.id === themeId) ?? HERBA_THEME;

  return (
    <I18nProvider>
      <ThemeProvider theme={activeTheme}>
        {scrollToTop ? <ScrollToTop /> : null}
        <PageShell config={defaultSiteConfig}>
          <ErrorBoundary>
            <Routes>
              <Route path="/" element={<HomePage config={defaultSiteConfig} />} />
              <Route path="/about" element={<AboutPage config={defaultSiteConfig} />} />
              <Route path="/products" element={<ProductsPage config={defaultSiteConfig} />} />
              <Route
                path="/products/category/:categoryId"
                element={<ProductsPage config={defaultSiteConfig} />}
              />
              <Route path="/products/:slug" element={<ProductDetailPage config={defaultSiteConfig} />} />
              <Route path="/ingredients" element={<IngredientsPage config={defaultSiteConfig} />} />
              <Route path="/contact" element={<ContactPage config={defaultSiteConfig} />} />
              <Route
                path="/tokens"
                element={
                  <TokensPreviewPage
                    config={defaultSiteConfig}
                    activeTheme={activeTheme}
                    onSelectTheme={setThemeId}
                    availableThemes={AVAILABLE_THEMES}
                  />
                }
              />
              <Route path="/legal/:slug" element={<LegalPage config={defaultSiteConfig} />} />
              <Route path="/thank-you" element={<ThankYouPage config={defaultSiteConfig} />} />
              <Route path="/404" element={<NotFoundPage config={defaultSiteConfig} />} />
              <Route path="*" element={<NotFoundPage config={defaultSiteConfig} />} />
            </Routes>
          </ErrorBoundary>
        </PageShell>
      </ThemeProvider>
    </I18nProvider>
  );
}

export function getRouterBasename(): string | undefined {
  return import.meta.env.BASE_URL.replace(/\/+$/, '') || undefined;
}

export function App() {
  return (
    <BrowserRouter basename={getRouterBasename()}>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;

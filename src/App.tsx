import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { PageShell, ThemeProvider, type DesignSystemTheme } from './design-system';
import { defaultSiteConfig } from './config/siteConfig';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { TokensPreviewPage } from './pages/TokensPreviewPage';
import {
  BlogPage,
  FaqsPage,
  IngredientsPage,
  LegalPage,
  NotFoundPage,
  ProductDetailPage,
  ProductsPage,
  TeamPage,
  TestimonialsPage,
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

export function App() {
  const [themeId, setThemeId] = useState<string>(HERBA_THEME.id);
  const activeTheme =
    AVAILABLE_THEMES.find((candidate) => candidate.id === themeId) ?? HERBA_THEME;

  return (
    <ThemeProvider theme={activeTheme}>
      <BrowserRouter>
        <ScrollToTop />
        <PageShell config={defaultSiteConfig}>
          <Routes>
            <Route path="/" element={<HomePage config={defaultSiteConfig} />} />
            <Route path="/about" element={<AboutPage config={defaultSiteConfig} />} />
            <Route path="/products" element={<ProductsPage config={defaultSiteConfig} />} />
            <Route path="/products/:slug" element={<ProductDetailPage config={defaultSiteConfig} />} />
            <Route path="/ingredients" element={<IngredientsPage config={defaultSiteConfig} />} />
            <Route path="/team" element={<TeamPage config={defaultSiteConfig} />} />
            <Route path="/testimonials" element={<TestimonialsPage config={defaultSiteConfig} />} />
            <Route path="/faqs" element={<FaqsPage config={defaultSiteConfig} />} />
            <Route path="/blog" element={<BlogPage config={defaultSiteConfig} />} />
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
            <Route
              path="/legal/:slug"
              element={<LegalPage config={defaultSiteConfig} />}
            />
            <Route path="/404" element={<NotFoundPage config={defaultSiteConfig} />} />
            <Route path="*" element={<NotFoundPage config={defaultSiteConfig} />} />
          </Routes>
        </PageShell>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;

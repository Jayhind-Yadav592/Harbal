import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { SiteConfig } from '../../config/siteConfig';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { Container } from './Container';
import { Reveal } from '../motion/Reveal';
import { BotanicalBackground } from './BotanicalBackground';

export interface PageShellProps {
  config: SiteConfig;
  children: ReactNode;
}

export function PageShell({ config, children }: PageShellProps) {
  return (
    <div className="ds-page-shell">
      <a href="#main-content" className="ds-skip-link">
        Skip to main content
      </a>
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter config={config} />
    </div>
  );
}

export interface PageHeroBannerProps {
  config: SiteConfig;
  title: string;
  breadcrumbCurrent: string;
}

/**
 * Reusable Dark Forest Rounded Page Header Banner (observed on About Us & Contact).
 * Integrates SiteHeader above the hairline and centered title/breadcrumb below.
 */
export function PageHeroBanner({ config, title, breadcrumbCurrent }: PageHeroBannerProps) {
  return (
    <div className="hb-shell-wrap">
      <section className="hb-dark-shell hb-page-hero ds-botanical-surface">
        <BotanicalBackground variant="banner" />
        <SiteHeader config={config} />
        <Container>
          <div className="hb-page-hero__body">
            <Reveal preset="fade-up" trigger="mount" durationMs={750}>
              <h1>{title}</h1>
            </Reveal>
            <Reveal preset="fade-up" trigger="mount" delayMs={100} durationMs={750}>
              <nav className="hb-breadcrumb" aria-label="Breadcrumb">
                <Link to="/" className="hb-breadcrumb__home">
                  Home
                </Link>
                <span aria-hidden="true"> – </span>
                <span>{breadcrumbCurrent}</span>
              </nav>
            </Reveal>
          </div>
        </Container>
      </section>
    </div>
  );
}

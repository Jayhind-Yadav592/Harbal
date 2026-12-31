import { ArrowRight } from 'lucide-react';
import { BotanicalBackground, Button, Container, Reveal, SiteHeader } from '../design-system';
import type { SiteConfig } from '../config/siteConfig';
import {
  BlogSection,
  CategoryQuickLinksSection,
  CraftedLivingSection,
  FaqSection,
  HerbaEyebrow,
  IngredientsSection,
  PartnerMarqueeSection,
  PromoBannerSection,
  StandardsSection,
  TestimonialsSection,
} from '../components/sections/HerbaSections';
import vanmoolHeroGreenImg from '../assets/products/vanmool-shilajit-hero-green.webp';

export function HomePage({ config }: { config: SiteConfig }) {
  return (
    <>
      <div className="hb-shell-wrap hb-hero-shell-wrap">
        <section className="hb-dark-shell hb-hero-shell ds-botanical-surface">
          <BotanicalBackground variant="hero" />
          <SiteHeader config={config} />
          <Container>
            <div className="hb-hero-grid">
              <Reveal preset="fade-right" trigger="mount" durationMs={750}>
                <div className="hb-hero__copy">
                  <HerbaEyebrow label="Prestige Herbal Care" />
                  <h1>
                    Nature,
                    <br />
                    Perfected Daily
                  </h1>
                  <p className="hb-hero__lead">
                    Expertly formulated botanical supplement delivering superior purity, enhanced
                    vitality, and balanced wellness through carefully selected herbal ingredients.
                  </p>
                  <div className="hb-hero__actions">
                    <Button
                      to="/products"
                      iconRight={<ArrowRight size={16} />}
                    >
                      Explore Catalog
                    </Button>
                    <Button
                      to="/about"
                      variant="secondary"
                      iconRight={<ArrowRight size={16} />}
                    >
                      Learn More
                    </Button>
                  </div>
                </div>
              </Reveal>

              <div className="hb-hero__bottle-entrance">
                <div className="hb-hero__visual">
                  <img
                    src={vanmoolHeroGreenImg}
                    alt="VANMOOL SHILAJIT deep green glass bottle with 60 Capsules label"
                    className="hb-hero__photo"
                  />
                </div>
              </div>
            </div>
          </Container>
        </section>
      </div>

      <StandardsSection />
      <CategoryQuickLinksSection />
      <PartnerMarqueeSection />
      <PromoBannerSection />
      <CraftedLivingSection />
      <TestimonialsSection />
      <IngredientsSection />
      <FaqSection />
      <BlogSection />
    </>
  );
}

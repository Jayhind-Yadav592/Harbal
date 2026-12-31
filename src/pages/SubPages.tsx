import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { Button, PageHeroBanner, Reveal, Section } from '../design-system';
import type { SiteConfig } from '../config/siteConfig';
import { BLOG_POSTS } from '../config/herbaData';
import {
  getCatalogProductBySlug,
  getCategoryById,
  getProductsByCategory,
} from '../config/catalogData';
import {
  BlogSection,
  CatalogProductCard,
  CatalogSection,
  CraftedLivingSection,
  FaqSection,
  HerbaEyebrow,
  IngredientsSection,
  PromoBannerSection,
  StandardsSection,
  TeamSection,
  TestimonialsSection,
} from '../components/sections/HerbaSections';
import { BlogThumbnailArtwork } from '../components/visuals/BotanicalVisuals';

export function ProductsPage({ config }: { config: SiteConfig }) {
  return (
    <>
      <PageHeroBanner config={config} title="Our Products" breadcrumbCurrent="Products" />
      <CatalogSection />
      <PromoBannerSection />
      <StandardsSection />
    </>
  );
}

export function ProductDetailPage({ config }: { config: SiteConfig }) {
  const { slug } = useParams();
  const product = slug ? getCatalogProductBySlug(slug) : undefined;
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [packCount, setPackCount] = useState(1);

  useEffect(() => {
    setSelectedImageIdx(0);
    setPackCount(1);
  }, [slug]);

  if (!product) {
    return <NotFoundPage config={config} />;
  }

  const category = getCategoryById(product.categoryId);
  const activeMedia = product.gallery[selectedImageIdx] ?? product.gallery[0];
  const relatedProducts = getProductsByCategory(product.categoryId)
    .filter((candidate) => candidate.slug !== product.slug)
    .slice(0, 3);

  return (
    <>
      <PageHeroBanner config={config} title={product.name} breadcrumbCurrent={product.name} />

      <Section surface="primary" padding="md">
        <div className="hb-standards-grid">
          <Reveal preset="fade-up" trigger="mount" durationMs={700}>
            <div className="hb-gallery-card">
              <div className="hb-gallery-stage">
                <img
                  src={activeMedia.src}
                  alt={activeMedia.alt}
                  className="hb-gallery-stage__photo"
                />
              </div>

              <div className="hb-gallery-thumbs" role="group" aria-label="Product image gallery">
                {product.gallery.map((media, idx) => (
                  <button
                    key={`${media.role}-${idx}`}
                    type="button"
                    className={`hb-gallery-thumb ${
                      idx === selectedImageIdx ? 'hb-gallery-thumb--active' : ''
                    }`}
                    aria-pressed={idx === selectedImageIdx}
                    onClick={() => setSelectedImageIdx(idx)}
                  >
                    <img src={media.src} alt="" className="hb-gallery-thumb__img" />
                    <span>{media.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal preset="fade-left" trigger="mount" delayMs={80}>
            <div className="ds-stack-md">
              {category && (
                <Link to={`/products?category=${category.id}`} style={{ width: 'fit-content' }}>
                  <HerbaEyebrow label={category.title} />
                </Link>
              )}
              <h2>{product.name}</h2>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                <span className="hb-inquiry-pill" style={{ fontSize: '0.95rem', padding: '0.4rem 0.9rem' }}>
                  Inquire for Price
                </span>
                <span className="hb-benefit-pill">{product.packSize}</span>
                <span className="hb-benefit-pill">{product.dosageForm}</span>
              </div>

              <p className="hb-muted">{product.summary}</p>

              <ul className="hb-checklist">
                <li>
                  <span className="hb-check-dot" aria-hidden="true">
                    <Check size={13} strokeWidth={3} />
                  </span>
                  <span>Brand: {config.brand.name}</span>
                </li>
                {category && (
                  <li>
                    <span className="hb-check-dot" aria-hidden="true">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    <span>Category: {category.title}</span>
                  </li>
                )}
                <li>
                  <span className="hb-check-dot" aria-hidden="true">
                    <Check size={13} strokeWidth={3} />
                  </span>
                  <span>Packaging Form: {product.labelSubtitle}</span>
                </li>
                <li>
                  <span className="hb-check-dot" aria-hidden="true">
                    <Check size={13} strokeWidth={3} />
                  </span>
                  <span>Pack Size: {product.packSize}</span>
                </li>
              </ul>

              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.85rem', paddingTop: '0.5rem' }}>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    border: '1px solid var(--ds-color-border-strong)',
                    borderRadius: 'var(--ds-radius-pill)',
                    padding: '0.2rem 0.5rem',
                    gap: '0.75rem',
                  }}
                >
                  <button
                    type="button"
                    className="ds-btn ds-btn--ghost ds-btn--sm"
                    aria-label="Decrease quantity"
                    onClick={() => setPackCount((c) => Math.max(1, c - 1))}
                  >
                    -
                  </button>
                  <span style={{ fontWeight: 600, minWidth: '1.25rem', textAlign: 'center' }} data-testid="detail-qty">
                    {packCount}
                  </span>
                  <button
                    type="button"
                    className="ds-btn ds-btn--ghost ds-btn--sm"
                    aria-label="Increase quantity"
                    onClick={() => setPackCount((c) => c + 1)}
                  >
                    +
                  </button>
                </div>

                <Button
                  to={`/contact?product=${encodeURIComponent(product.slug)}&qty=${packCount}`}
                  iconRight={<ArrowRight size={16} />}
                >
                  Request Wholesale Quote
                </Button>
                <Button
                  to={category ? `/products?category=${category.id}` : '/products'}
                  variant="secondary"
                  iconRight={<ArrowRight size={16} />}
                >
                  {category ? `More in ${category.shortLabel}` : 'All Products'}
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {relatedProducts.length > 0 && (
        <Section surface="secondary" padding="md">
          <div className="ds-stack-lg">
            <div className="hb-section-intro hb-section-intro--center">
              <HerbaEyebrow label={category?.shortLabel ?? 'Category Selection'} center />
              <h2>More from {category?.title ?? 'Catalog'}</h2>
            </div>

            <div className="hb-products-grid">
              {relatedProducts.map((related) => (
                <CatalogProductCard key={related.slug} product={related} />
              ))}
            </div>
          </div>
        </Section>
      )}

      <IngredientsSection />
      <FaqSection />
    </>
  );
}

export function IngredientsPage({ config }: { config: SiteConfig }) {
  return (
    <>
      <PageHeroBanner config={config} title="Botanical Ingredients" breadcrumbCurrent="Ingredients" />
      <IngredientsSection />
      <CraftedLivingSection />
      <StandardsSection />
    </>
  );
}

export function TeamPage({ config }: { config: SiteConfig }) {
  return (
    <>
      <PageHeroBanner config={config} title="Our Team" breadcrumbCurrent="Our Team" />
      <TeamSection />
      <TestimonialsSection />
    </>
  );
}

export function TestimonialsPage({ config }: { config: SiteConfig }) {
  return (
    <>
      <PageHeroBanner config={config} title="Testimonials" breadcrumbCurrent="Testimonials" />
      <TestimonialsSection />
      <PromoBannerSection />
    </>
  );
}

export function FaqsPage({ config }: { config: SiteConfig }) {
  return (
    <>
      <PageHeroBanner config={config} title="Frequently Asked Questions" breadcrumbCurrent="FAQs" />
      <FaqSection />
      <PromoBannerSection />
    </>
  );
}

export function BlogPage({ config }: { config: SiteConfig }) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const categories = ['All', 'Wellness', 'Stress', 'Energy'];
  const visiblePosts =
    selectedCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selectedCategory);

  return (
    <>
      <PageHeroBanner config={config} title="Wellness Journal" breadcrumbCurrent="Blog" />
      <Section surface="primary" padding="md">
        <div className="ds-stack-lg">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', justifyContent: 'center' }}>
            {categories.map((cat) => (
              <Button
                key={cat}
                size="sm"
                variant={selectedCategory === cat ? 'primary' : 'outline'}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </Button>
            ))}
          </div>

          <div className="hb-blog-grid">
            {visiblePosts.map((post) => (
              <article key={post.slug} className="hb-blog-card">
                <div className="hb-blog-card__thumb">
                  {post.imageSrc ? (
                    <img src={post.imageSrc} alt={post.title} loading="lazy" />
                  ) : (
                    <BlogThumbnailArtwork variant={post.visualVariant} />
                  )}
                </div>
                <div className="hb-blog-meta">
                  <span>{post.author}</span>
                  <span>&middot;</span>
                  <span>{post.date}</span>
                  <span>&middot;</span>
                  <span>{post.category}</span>
                </div>
                <h3>{post.title}</h3>
                <p className="hb-muted" style={{ fontSize: 'var(--ds-text-sm)' }}>
                  {post.excerpt}
                </p>
              </article>
            ))}
          </div>
        </div>
      </Section>
      <BlogSection />
    </>
  );
}

export function LegalPage({ config }: { config: SiteConfig }) {
  const { slug } = useParams();
  const isPrivacy = slug === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms & Conditions';

  return (
    <>
      <PageHeroBanner config={config} title={title} breadcrumbCurrent={title} />
      <Section surface="primary" padding="md" width="narrow">
        <div className="ds-stack-md">
          <HerbaEyebrow label="Legal Information" />
          <h2>{title}</h2>
          <p className="hb-muted">
            {isPrivacy
              ? `${config.brand.name} respects your privacy. Any newsletter email address or contact inquiry submitted on this starter site is processed locally in your browser unless connected to a backend endpoint.`
              : `Use of the ${config.brand.name} design system starter and wellness catalog is provided for demonstration and configurable website deployment.`}
          </p>
          <div>
            <Button to="/" variant="secondary" iconRight={<ArrowRight size={16} />}>
              Back to Home
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}

export function NotFoundPage({ config }: { config: SiteConfig }) {
  return (
    <>
      <PageHeroBanner config={config} title="404 — Page Not Found" breadcrumbCurrent="404" />
      <Section surface="primary" padding="lg">
        <div style={{ textAlign: 'center', maxWidth: '34rem', marginInline: 'auto' }} className="ds-stack-md">
          <h2>This Botanical Path Isn&apos;t Here</h2>
          <p className="hb-muted">
            The page you requested could not be found. Return to the homepage to explore our
            supplements and wellness journal.
          </p>
          <div>
            <Button to="/" iconRight={<ArrowRight size={16} />}>
              Back to Home
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}

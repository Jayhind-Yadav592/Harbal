import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Folder,
  Leaf,
  Microscope,
  Minus,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Sprout,
  Star,
  User,
  X,
} from 'lucide-react';
import {
  BLOG_POSTS,
  FAQS,
  FORMULA_METRICS,
  INGREDIENTS_BREAKDOWN,
  PARTNER_LOGOS,
  QUALITY_CHECKLIST,
  STANDARDS_PILLARS,
  STORY_MILESTONES,
  TEAM_MEMBERS,
  TESTIMONIALS,
  WHO_WE_ARE_PILLARS,
} from '../../config/herbaData';
import {
  CATALOG_PRODUCTS,
  PRODUCT_CATEGORIES,
  getCategoryById,
  getProductsByCategory,
  isValidCategoryId,
  type CatalogProduct,
  type ProductCategoryId,
} from '../../config/catalogData';
import { useReveal } from '../../hooks/useReveal';
import { Button } from '../ui/Button';
import { Container } from '../layout/Container';
import { Section } from '../layout/Section';
import { Reveal } from '../motion/Reveal';
import { StaggerGroup } from '../motion/StaggerGroup';
import { BotanicalBackground } from '../layout/BotanicalBackground';
import {
  BlogThumbnailArtwork,
  HerbaLeafIcon,
  PartnerBadgeIcon,
  TeamPortraitArtwork,
} from '../visuals/BotanicalVisuals';
import vanmoolMasterImg from '../../assets/products/vanmool-shilajit-master.png';
import vanmoolHeroGreenImg from '../../assets/products/vanmool-shilajit-hero-green.webp';
import vanmoolStandardsImg from '../../assets/products/vanmool-shilajit-standards.png';
import vanmoolHandImg from '../../assets/products/vanmool-shilajit-hand.png';
import craftedLifestyleImg from '../../assets/editorial/crafted-lifestyle.png';
import mortarHerbsImg from '../../assets/editorial/mortar-herbs.png';
import './HerbaSections.css';

export function HerbaEyebrow({
  label,
  center = false,
}: {
  label: string;
  center?: boolean;
}) {
  return (
    <span className={`hb-eyebrow ${center ? 'hb-eyebrow--center' : ''}`}>
      <HerbaLeafIcon size={18} />
      <span>{label}</span>
    </span>
  );
}

function PillarIcon({ icon }: { icon: 'leaf' | 'microscope' | 'shield' | 'mortar' | 'wellness' }) {
  switch (icon) {
    case 'leaf':
      return <Leaf size={26} strokeWidth={1.75} />;
    case 'microscope':
      return <Microscope size={26} strokeWidth={1.75} />;
    case 'shield':
      return <ShieldCheck size={26} strokeWidth={1.75} />;
    case 'mortar':
      return <Sprout size={26} strokeWidth={1.75} />;
    case 'wellness':
      return <Sparkles size={26} strokeWidth={1.75} />;
  }
}

export function StandardsSection() {
  return (
    <Section surface="primary" padding="md">
      <div className="hb-standards-grid">
        <Reveal preset="fade-right">
          <div className="hb-standards-stage">
            <div className="hb-emerald-card">
              {STANDARDS_PILLARS.map((pillar) => (
                <div key={pillar.title} className="hb-emerald-card__item">
                  <span className="hb-emerald-card__icon" aria-hidden="true">
                    <PillarIcon icon={pillar.icon} />
                  </span>
                  <h3 className="hb-emerald-card__title">{pillar.title}</h3>
                  <p className="hb-emerald-card__desc">{pillar.description}</p>
                </div>
              ))}
            </div>
            <div className="hb-standards-bottle">
              <img
                src={vanmoolStandardsImg}
                alt="VANMOOL SHILAJIT 60 Capsules studio bottle"
                className="hb-standards-photo"
              />
            </div>
          </div>
        </Reveal>

        <Reveal preset="fade-left" delayMs={100}>
          <div className="ds-stack-md">
            <HerbaEyebrow label="Clean & Trusted Formula" />
            <h2>Only the Best Botanicals</h2>
            <p className="hb-muted">
              We select high-quality plant extracts to create powerful herbal supplements that
              support immunity, energy, and overall balance.
            </p>
            <div>
              <h3 style={{ marginBottom: '1rem' }}>Trusted Quality Standards</h3>
              <ul className="hb-checklist">
                {QUALITY_CHECKLIST.map((item) => (
                  <li key={item}>
                    <span className="hb-check-dot" aria-hidden="true">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

export function CatalogProductCard({ product }: { product: CatalogProduct }) {
  const category = getCategoryById(product.categoryId);

  return (
    <article className="hb-product-card hb-catalog-card">
      <div className="hb-catalog-card__head">
        <span className="hb-benefit-pill">{category?.shortLabel ?? product.categoryId}</span>
        <span className="hb-benefit-pill">{product.packSize}</span>
      </div>

      <Link to={`/products/${product.slug}`} className="hb-catalog-card__media">
        <img
          src={product.mainImage}
          alt={`VANMOOL ${product.name} (${product.packSize})`}
          className="hb-catalog-card__photo"
          loading="lazy"
        />
      </Link>

      <div className="hb-catalog-card__body">
        <h3 className="hb-catalog-card__title">
          <Link to={`/products/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="hb-catalog-card__meta">
          {product.labelSubtitle} &middot; {product.packSize}
        </p>

        <div className="hb-catalog-card__price-row">
          <span className="hb-inquiry-pill">Inquire for Price</span>
          <Link to={`/products/${product.slug}`} className="hb-catalog-card__detail-link">
            View Details <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function CategoryQuickLinksSection() {
  return (
    <Section surface="primary" padding="md">
      <div className="ds-stack-lg">
        <Reveal preset="fade-up">
          <div className="hb-section-intro hb-section-intro--center">
            <HerbaEyebrow label="VANMOOL Catalog" center />
            <h2>Browse by Wellness Category</h2>
            <p className="hb-muted">
              Explore {CATALOG_PRODUCTS.length} verified VANMOOL botanical formulations organized
              across {PRODUCT_CATEGORIES.length} health categories.
            </p>
          </div>
        </Reveal>

        <div className="hb-category-quick-grid">
          {PRODUCT_CATEGORIES.map((category) => {
            const count = getProductsByCategory(category.id).length;
            return (
              <Link
                key={category.id}
                to={`/products?category=${category.id}`}
                className="hb-category-quick-card"
              >
                <div className="hb-category-quick-card__top">
                  <span className="hb-benefit-pill">{count} Products</span>
                </div>

                <div className="hb-category-quick-card__thumb-wrap">
                  <img
                    src={category.previewImage}
                    alt={`${category.title} preview packaging`}
                    className="hb-category-quick-card__thumb"
                    loading="lazy"
                  />
                </div>

                <div className="hb-category-quick-card__foot">
                  <h3 className="hb-category-quick-card__title">{category.title}</h3>
                  <span className="hb-category-quick-card__cta">
                    Explore Category <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <Button to="/products" iconRight={<ArrowRight size={16} />}>
            View All {CATALOG_PRODUCTS.length} Products
          </Button>
        </div>
      </div>
    </Section>
  );
}

function readCategoryFromLocation(): ProductCategoryId | 'all' {
  if (typeof window === 'undefined') return 'all';
  const param = new URLSearchParams(window.location.search).get('category');
  return isValidCategoryId(param) ? param : 'all';
}

export function CatalogSection() {
  const [activeCategoryId, setActiveCategoryId] = useState<ProductCategoryId | 'all'>(
    readCategoryFromLocation
  );
  const [categoryQuery, setCategoryQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const layoutRef = useRef<HTMLDivElement>(null);
  const sidebarListRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const syncFromPopState = () => {
      setActiveCategoryId(readCategoryFromLocation());
    };
    window.addEventListener('popstate', syncFromPopState);
    return () => window.removeEventListener('popstate', syncFromPopState);
  }, []);

  const activeCategory =
    activeCategoryId === 'all' ? undefined : getCategoryById(activeCategoryId);
  const visibleProducts =
    activeCategoryId === 'all'
      ? CATALOG_PRODUCTS
      : getProductsByCategory(activeCategoryId);

  const normalizedQuery = categoryQuery.trim().toLowerCase();
  const filteredSidebarCategories = normalizedQuery
    ? PRODUCT_CATEGORIES.filter(
        (cat) =>
          cat.title.toLowerCase().includes(normalizedQuery) ||
          cat.shortLabel.toLowerCase().includes(normalizedQuery)
      )
    : PRODUCT_CATEGORIES;

  const handleSelectCategory = (nextId: ProductCategoryId | 'all') => {
    if (nextId === activeCategoryId) {
      setMobileMenuOpen(false);
      return;
    }

    const prevSidebarScroll = sidebarListRef.current?.scrollTop ?? 0;
    const layoutTopBefore = layoutRef.current?.getBoundingClientRect().top ?? 0;

    setActiveCategoryId(nextId);
    setMobileMenuOpen(false);

    if (typeof window !== 'undefined') {
      const nextUrl = new URL(window.location.href);
      if (nextId === 'all') {
        nextUrl.searchParams.delete('category');
      } else {
        nextUrl.searchParams.set('category', nextId);
      }
      window.history.pushState({ category: nextId }, '', nextUrl.toString());

      // Prevent browser height-collapse clamping into the footer when user switches categories while scrolled mid-grid.
      if (layoutTopBefore < -80) {
        const targetTop = Math.max(0, Math.round(window.scrollY + layoutTopBefore - 24));
        window.scrollTo({ top: targetTop, behavior: 'instant' });
      }

      requestAnimationFrame(() => {
        if (sidebarListRef.current) {
          sidebarListRef.current.scrollTop = prevSidebarScroll;
        }
      });
    }
  };

  return (
    <Section surface="primary" padding="md">
      <div ref={layoutRef} className="hb-catalog-layout">
        <aside className="hb-catalog-sidebar" aria-label="Herbal product categories">
          <button
            type="button"
            className="hb-catalog-sidebar__mobile-trigger"
            aria-expanded={mobileMenuOpen}
            aria-controls="hb-catalog-sidebar-panel"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <span className="hb-catalog-sidebar__mobile-meta">
              <span className="hb-catalog-sidebar__mobile-eyebrow">Herbal Categories</span>
              <span className="hb-catalog-sidebar__mobile-current">
                {activeCategory ? activeCategory.title : 'All Products'} ({visibleProducts.length})
              </span>
            </span>
            <ChevronDown
              size={18}
              className={`hb-catalog-sidebar__chevron ${
                mobileMenuOpen ? 'hb-catalog-sidebar__chevron--open' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          <div
            id="hb-catalog-sidebar-panel"
            className={`hb-catalog-sidebar__panel ${
              mobileMenuOpen ? 'hb-catalog-sidebar__panel--open' : ''
            }`}
          >
            <div className="hb-catalog-sidebar__header">
              <h2 className="hb-catalog-sidebar__heading">Herbal Categories</h2>
              <span className="hb-catalog-sidebar__total-note">
                {PRODUCT_CATEGORIES.length} Categories &middot; {CATALOG_PRODUCTS.length} SKUs
              </span>
            </div>

            <div className="hb-catalog-search">
              <Search size={15} className="hb-catalog-search__icon" aria-hidden="true" />
              <label htmlFor="hb-category-search-input" className="ds-sr-only">
                Search herbal categories
              </label>
              <input
                id="hb-category-search-input"
                type="search"
                value={categoryQuery}
                onChange={(e) => setCategoryQuery(e.target.value)}
                placeholder="Search categories..."
                className="hb-catalog-search__input"
              />
              {categoryQuery && (
                <button
                  type="button"
                  className="hb-catalog-search__clear"
                  aria-label="Clear category search"
                  onClick={() => setCategoryQuery('')}
                >
                  <X size={14} aria-hidden="true" />
                </button>
              )}
            </div>

            <nav
              ref={sidebarListRef}
              className="hb-catalog-sidebar__list"
              aria-label="Category list"
            >
              <button
                type="button"
                className={`hb-sidebar-cat ${
                  activeCategoryId === 'all' ? 'hb-sidebar-cat--active' : ''
                }`}
                aria-pressed={activeCategoryId === 'all'}
                onClick={() => handleSelectCategory('all')}
              >
                <span className="hb-sidebar-cat__name">All Products</span>
                <span className="hb-sidebar-cat__count">{CATALOG_PRODUCTS.length}</span>
              </button>

              {filteredSidebarCategories.length > 0 ? (
                filteredSidebarCategories.map((category) => {
                  const count = getProductsByCategory(category.id).length;
                  const isSelected = activeCategoryId === category.id;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      className={`hb-sidebar-cat ${isSelected ? 'hb-sidebar-cat--active' : ''}`}
                      aria-pressed={isSelected}
                      onClick={() => handleSelectCategory(category.id)}
                    >
                      <span className="hb-sidebar-cat__name">{category.title}</span>
                      <span className="hb-sidebar-cat__count">{count}</span>
                    </button>
                  );
                })
              ) : (
                <div className="hb-catalog-sidebar__empty">
                  No categories match &ldquo;{categoryQuery}&rdquo;.
                </div>
              )}
            </nav>
          </div>
        </aside>

        <div className="hb-catalog-main">
          <div className="hb-catalog-main__header">
            <div className="hb-catalog-main__title-group">
              <HerbaEyebrow label={activeCategory ? 'Selected Category' : 'Complete Catalogue'} />
              <h2>{activeCategory ? activeCategory.title : 'All Herbal Products'}</h2>
              <p className="hb-muted">
                {activeCategory
                  ? activeCategory.description
                  : `Browse all ${CATALOG_PRODUCTS.length} verified VANMOOL botanical formulations across ${PRODUCT_CATEGORIES.length} herbal categories.`}
              </p>
            </div>

            <div className="hb-catalog-status">
              <span>
                Showing <strong>{visibleProducts.length}</strong> of {CATALOG_PRODUCTS.length}{' '}
                products
              </span>
              {activeCategory && (
                <button
                  type="button"
                  className="hb-catalog-status__reset"
                  onClick={() => handleSelectCategory('all')}
                >
                  All Products ({CATALOG_PRODUCTS.length})
                </button>
              )}
            </div>
          </div>

          <div className="hb-catalog-products-grid">
            {visibleProducts.map((product) => (
              <CatalogProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

export function PartnerMarqueeSection() {
  const rowA = [...PARTNER_LOGOS, ...PARTNER_LOGOS];
  const rowB = [...PARTNER_LOGOS.slice(3), ...PARTNER_LOGOS.slice(0, 3), ...PARTNER_LOGOS.slice(3), ...PARTNER_LOGOS.slice(0, 3)];

  return (
    <Section surface="primary" padding="sm">
      <div className="ds-stack-md">
        <Reveal preset="fade-up">
          <div className="hb-section-intro hb-section-intro--center">
            <h2>Powered by Nature&apos;s Best</h2>
          </div>
        </Reveal>

        <div className="hb-marquee-wrap" aria-label="Botanical partner organizations">
          <div className="hb-marquee-row">
            <div className="hb-marquee-track">
              {rowA.map((partner, idx) => (
                <div key={`a-${partner.name}-${idx}`} className="hb-partner-pill">
                  <PartnerBadgeIcon index={idx} />
                  <div>
                    <span className="hb-partner-pill__name">{partner.name}</span>
                    <span className="hb-partner-pill__sub">{partner.tagline}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="hb-marquee-row hb-marquee-row--reverse">
            <div className="hb-marquee-track">
              {rowB.map((partner, idx) => (
                <div key={`b-${partner.name}-${idx}`} className="hb-partner-pill">
                  <PartnerBadgeIcon index={idx + 2} />
                  <div>
                    <span className="hb-partner-pill__name">{partner.name}</span>
                    <span className="hb-partner-pill__sub">{partner.tagline}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

export function PromoBannerSection() {
  const { ref, isVisible } = useReveal<HTMLDivElement>({ threshold: 0.2, once: true });

  return (
    <Section surface="primary" padding="sm">
      <div
        ref={ref}
        className="hb-promo-banner ds-botanical-surface"
        data-visible={isVisible ? 'true' : 'false'}
      >
        <BotanicalBackground variant="banner" />
        <div className="hb-promo-banner__copy ds-stack-md">
          <h2 className="hb-promo-banner__title">Nature-Inspired Herbal Wellness</h2>
          <p className="hb-muted-inverse hb-promo-banner__desc">
            Explore 40 VANMOOL herbal formulations across 8 wellness categories, crafted for your
            herbal wellness needs.
          </p>
          <div className="hb-promo-banner__actions">
            <Button
              to="/products"
              variant="secondary"
              className="hb-promo-banner__cta"
              iconRight={<ArrowRight size={16} />}
            >
              Explore Products
            </Button>
          </div>
        </div>

        <div className="hb-promo-banner__visual">
          <div className="hb-promo-banner__bottle-wrap">
            <img
              src={vanmoolHeroGreenImg}
              alt="VANMOOL green botanical apothecary bottle"
              className="hb-promo-banner__photo"
            />
          </div>
        </div>
      </div>
    </Section>
  );
}

function AnimatedCounterBar({ label, targetPercent }: { label: string; targetPercent: number }) {
  const { ref, isVisible } = useReveal<HTMLDivElement>({ threshold: 0.2, once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    let frameId = 0;
    const start = performance.now();
    const duration = 1100;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(targetPercent * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isVisible, targetPercent]);

  return (
    <div ref={ref}>
      <div className="hb-meter__row">
        <span>{label}</span>
        <span>{count}%</span>
      </div>
      <div className="hb-meter__track" role="progressbar" aria-valuenow={count} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
        <div
          className="hb-meter__fill"
          style={{ width: isVisible ? `${targetPercent}%` : '0%' }}
        />
      </div>
    </div>
  );
}

export function CraftedLivingSection() {
  return (
    <Section surface="primary" padding="md">
      <div className="hb-crafted-grid">
        <Reveal preset="fade-right">
          <img
            src={craftedLifestyleImg}
            alt="Natural sunlight morning wellness with botanical drink"
            className="hb-crafted-photo"
          />
        </Reveal>

        <Reveal preset="fade-left" delayMs={100}>
          <div className="ds-stack-md">
            <HerbaEyebrow label="Who We Are" />
            <h2>Crafted for Natural Living</h2>
            <p className="hb-muted">
              Our mission is delivering high-quality herbal formulas that enhance daily vitality,
              strengthen immunity, and promote balanced health.
            </p>

            <div className="hb-crafted-subgrid">
              <div className="hb-pillar-list">
                {WHO_WE_ARE_PILLARS.map((pillar) => (
                  <div key={pillar.title} className="hb-pillar-item">
                    <span className="hb-pillar-item__icon" aria-hidden="true">
                      <PillarIcon icon={pillar.icon} />
                    </span>
                    <div>
                      <h3 className="hb-pillar-item__title">{pillar.title}</h3>
                      <p className="hb-pillar-item__desc">{pillar.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="ds-stack-md">
                <p className="hb-muted" style={{ fontSize: 'var(--ds-text-sm)' }}>
                  Every formulation undergoes potency verification and purity screening before
                  release.
                </p>
                <div className="hb-meters">
                  {FORMULA_METRICS.map((metric) => (
                    <AnimatedCounterBar
                      key={metric.label}
                      label={metric.label}
                      targetPercent={metric.targetPercent}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

export function TestimonialsSection() {
  const [pageIdx, setPageIdx] = useState(0);
  const totalPages = Math.ceil(TESTIMONIALS.length / 2);
  const visibleItems = TESTIMONIALS.slice(pageIdx * 2, pageIdx * 2 + 2);

  return (
    <Section surface="primary" padding="md">
      <div className="ds-stack-lg">
        <Reveal preset="fade-up">
          <div className="hb-section-intro hb-section-intro--center">
            <HerbaEyebrow label="What They Say" center />
            <h2>Proven by Experience</h2>
            <p className="hb-muted">
              Our customers share real results using herbal supplements that support daily energy,
              immunity, and balanced healthy living.
            </p>
          </div>
        </Reveal>

        <div className="hb-testimonials-layout">
          <div>
            <div className="hb-testimonials-cards">
              {visibleItems.map((item) => (
                <article key={item.id} className="hb-testimonial-card">
                  <div className="ds-stack-md">
                    <div className="hb-stars" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={15} fill="currentColor" aria-hidden="true" />
                      ))}
                    </div>
                    <p className="hb-testimonial-card__quote">{item.quote}</p>
                  </div>

                  <div className="hb-testimonial-card__foot">
                    <div className="hb-testimonial-author">
                      <span
                        className="hb-avatar"
                        style={{ backgroundColor: item.accentHue }}
                        aria-hidden="true"
                      >
                        {item.initials}
                      </span>
                      <div>
                        <strong>{item.author}</strong>
                        <span className="hb-testimonial-author__role">{item.role}</span>
                      </div>
                    </div>
                    <span className="hb-quote-glyph" aria-hidden="true">
                      &rdquo;
                    </span>
                  </div>
                </article>
              ))}
            </div>

            <div className="hb-slider-controls" aria-label="Testimonial slides">
              <button
                type="button"
                className="ds-btn ds-btn--ghost ds-btn--sm"
                aria-label="Previous testimonials"
                onClick={() => setPageIdx((prev) => (prev - 1 + totalPages) % totalPages)}
              >
                <ChevronLeft size={16} />
              </button>

              {Array.from({ length: totalPages }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`hb-dot ${idx === pageIdx ? 'hb-dot--active' : ''}`}
                  aria-label={`Show testimonial pair ${idx + 1}`}
                  aria-pressed={idx === pageIdx}
                  onClick={() => setPageIdx(idx)}
                />
              ))}

              <button
                type="button"
                className="ds-btn ds-btn--ghost ds-btn--sm"
                aria-label="Next testimonials"
                onClick={() => setPageIdx((prev) => (prev + 1) % totalPages)}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          <Reveal preset="scale-in" delayMs={100}>
            <div className="hb-rating-card">
              <div className="hb-rating-card__bottle">
                <img
                  src={vanmoolMasterImg}
                  alt="VANMOOL SHILAJIT 60 Capsules bottle"
                  className="hb-rating-card__photo"
                />
              </div>
              <div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, fontSize: '1.1rem' }}>
                  <span>4.9</span>
                  <span style={{ display: 'inline-flex', color: '#08400a' }} aria-label="4.9 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={15} fill="currentColor" aria-hidden="true" />
                    ))}
                  </span>
                </div>
                <div style={{ fontSize: '0.8125rem', fontWeight: 500 }}>Based on 2298 Review</div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

export function IngredientsSection() {
  return (
    <div className="hb-shell-wrap">
      <section className="hb-dark-shell hb-ingredients-shell ds-botanical-surface">
        <BotanicalBackground variant="canopy" />
        <span className="hb-watermark" aria-hidden="true">
          VANMOOL
        </span>
        <Container>
          <Reveal preset="fade-up">
            <div className="hb-section-intro hb-section-intro--center ds-botanical-content">
              <HerbaEyebrow label="Botanical Ingredients" center />
              <h2>Nature Inside Every Dose</h2>
              <p className="hb-muted-inverse">
                Each capsule contains powerful botanical extracts designed to enhance immunity,
                boost energy, and promote daily wellness.
              </p>
            </div>
          </Reveal>

          <div className="hb-ingredients-stage">
            <div className="hb-ingredient-col hb-ingredient-col--left">
              {INGREDIENTS_BREAKDOWN.left.map((item, idx) => (
                <Reveal key={item.title} preset="fade-right" delayMs={idx * 80}>
                  <div className="hb-ingredient-item">
                    <span className="hb-ingredient-item__icon" aria-hidden="true">
                      <Leaf size={22} />
                    </span>
                    <div>
                      <h3 className="hb-ingredient-item__title">{item.title}</h3>
                      <p className="hb-ingredient-item__desc">{item.description}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal preset="scale-in" delayMs={80}>
              <div className="hb-ingredient-center">
                <div className="hb-ingredient-circle">
                  <img
                    src={vanmoolHandImg}
                    alt="Hand holding VANMOOL SHILAJIT 60 Capsules glass bottle"
                    className="hb-circle-photo"
                  />
                </div>
              </div>
            </Reveal>

            <div className="hb-ingredient-col">
              {INGREDIENTS_BREAKDOWN.right.map((item, idx) => (
                <Reveal key={item.title} preset="fade-left" delayMs={idx * 80}>
                  <div className="hb-ingredient-item">
                    <span className="hb-ingredient-item__icon" aria-hidden="true">
                      <Leaf size={22} />
                    </span>
                    <div>
                      <h3 className="hb-ingredient-item__title">{item.title}</h3>
                      <p className="hb-ingredient-item__desc">{item.description}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQS[0].id);

  return (
    <Section surface="primary" padding="md">
      <div className="hb-faq-grid">
        <Reveal preset="fade-right">
          <div>
            <div className="ds-stack-md">
              <HerbaEyebrow label="Need Help?" />
              <h2>Everything You Need to Know</h2>
              <p className="hb-muted">
                Explore helpful answers about our herbal products, ingredients, safety, and how to
                use them effectively.
              </p>
            </div>

            <div className="hb-faq-cta-card ds-botanical-surface ds-botanical-surface--card">
              <BotanicalBackground variant="card" />
              <div className="ds-stack-md ds-botanical-content">
                <h3>Still Curious? Ask Us Anything</h3>
                <p className="hb-muted-inverse" style={{ fontSize: 'var(--ds-text-sm)' }}>
                  Our team is ready to support you anytime.
                </p>
                <div>
                  <Button to="/contact" size="sm" iconRight={<ArrowRight size={15} />}>
                    Contact Us
                  </Button>
                </div>
              </div>
              <img
                src={mortarHerbsImg}
                alt="Fresh herbs in botanical mortar and pestle"
                className="hb-mortar-photo ds-botanical-content"
              />
            </div>
          </div>
        </Reveal>

        <Reveal preset="fade-left" delayMs={100}>
          <div>
            <div className="ds-stack-md">
              <h2>General Questions</h2>
              <p className="hb-muted">
                Find helpful answers about our herbal supplements, ingredients, benefits, and how to
                use them safely daily.
              </p>
            </div>

            <div className="hb-faq-list">
              {FAQS.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                  <div key={faq.id} className="hb-faq-item">
                    <button
                      type="button"
                      className="hb-faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={`${faq.id}-panel`}
                      onClick={() => setOpenId((prev) => (prev === faq.id ? '' : faq.id))}
                    >
                      <span
                        className={`hb-faq-badge ${isOpen ? 'hb-faq-badge--open' : ''}`}
                        aria-hidden="true"
                      >
                        {isOpen ? <Minus size={14} strokeWidth={2.75} /> : <Plus size={14} strokeWidth={2.75} />}
                      </span>
                      <span>{faq.question}</span>
                    </button>

                    <div
                      id={`${faq.id}-panel`}
                      className={`hb-faq-collapse ${isOpen ? 'hb-faq-collapse--open' : ''}`}
                      aria-hidden={!isOpen}
                    >
                      <div className="hb-faq-collapse__inner">
                        <div className="hb-faq-answer">{faq.answer}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

export function BlogSection() {
  return (
    <Section surface="primary" padding="md">
      <div className="ds-stack-lg">
        <Reveal preset="fade-up">
          <div className="hb-section-intro hb-section-intro--center">
            <HerbaEyebrow label="Wellness Journal" center />
            <h2>Stories &amp; Herbal Research</h2>
            <p className="hb-muted">
              Insights on plant-based formulations, adaptogens, and daily energy habits from our
              botanical team.
            </p>
          </div>
        </Reveal>

        <StaggerGroup className="hb-blog-grid" staggerMs={90}>
          {BLOG_POSTS.map((post) => (
            <article key={post.slug} className="hb-blog-card">
              <div className="hb-blog-card__thumb">
                {post.imageSrc ? (
                  <img src={post.imageSrc} alt={post.title} loading="lazy" />
                ) : (
                  <BlogThumbnailArtwork variant={post.visualVariant} />
                )}
              </div>

              <div className="hb-blog-meta">
                <span className="hb-blog-meta__item">
                  <User size={14} className="hb-blog-meta__icon" aria-hidden="true" />
                  <span>{post.author}</span>
                </span>
                <span className="hb-blog-meta__item">
                  <Calendar size={14} className="hb-blog-meta__icon" aria-hidden="true" />
                  <span>{post.date}</span>
                </span>
                <span className="hb-blog-meta__item">
                  <Folder size={14} className="hb-blog-meta__icon" aria-hidden="true" />
                  <span>{post.category}</span>
                </span>
              </div>

              <h3>{post.title}</h3>
              <p className="hb-muted" style={{ fontSize: 'var(--ds-text-sm)' }}>
                {post.excerpt}
              </p>
              <div className="hb-blog-card__cta">
                <Button to="/blog" variant="secondary" size="sm">
                  Learn more
                </Button>
              </div>
            </article>
          ))}
        </StaggerGroup>
      </div>
    </Section>
  );
}

export function StoryTimelineSection() {
  return (
    <div className="hb-shell-wrap">
      <section
        className="hb-dark-shell ds-botanical-surface"
        style={{ paddingBlock: 'clamp(3rem, 5.5vw, 4.75rem)' }}
      >
        <BotanicalBackground variant="canopy" />
        <Container>
          <div style={{ position: 'relative', zIndex: 2 }}>
            <div className="hb-story-top">
              <Reveal preset="fade-right">
                <div className="ds-stack-md">
                  <HerbaEyebrow label="Our Story" />
                  <h2>From Nature to Wellness</h2>
                </div>
              </Reveal>

              <Reveal preset="fade-left" delayMs={100}>
                <div className="ds-stack-md hb-muted-inverse">
                  <p>
                    Our journey began with a simple belief—true wellness starts with nature. In a
                    world filled with synthetic solutions, we set out to create a cleaner, more
                    natural approach to daily health.
                  </p>
                  <p>
                    By combining traditional herbal knowledge with modern scientific formulation, we
                    developed supplements that not only support your body but also align with a
                    healthier lifestyle.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="hb-timeline">
              {STORY_MILESTONES.map((milestone, idx) => (
                <Reveal key={milestone.year} preset="fade-up" delayMs={idx * 90}>
                  <div className="hb-timeline__item">
                    <span className="hb-timeline__dot" aria-hidden="true" />
                    <span className="hb-timeline__year">{milestone.year}</span>
                    <h3>{milestone.title}</h3>
                    <p className="hb-muted-inverse" style={{ fontSize: 'var(--ds-text-sm)' }}>
                      {milestone.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

export function TeamSection() {
  return (
    <Section surface="primary" padding="md">
      <div className="ds-stack-lg">
        <Reveal preset="fade-up">
          <div className="hb-section-intro hb-section-intro--center">
            <HerbaEyebrow label="Our Professionals" center />
            <h2>Experts Behind the Formula</h2>
            <p className="hb-muted">
              Skilled specialists work together to develop premium herbal supplements supporting
              immunity, energy, and balanced health.
            </p>
          </div>
        </Reveal>

        <StaggerGroup className="ds-grid ds-grid--cols-3" staggerMs={90}>
          {TEAM_MEMBERS.map((member, idx) => (
            <article key={member.name} className="hb-team-card">
              <div className="hb-team-card__img">
                {member.imageSrc ? (
                  <img src={member.imageSrc} alt={`${member.name} — ${member.role}`} loading="lazy" />
                ) : (
                  <TeamPortraitArtwork name={member.name} tone={member.tone} index={idx} />
                )}
              </div>
              <div>
                <h3>{member.name}</h3>
                <p className="hb-muted" style={{ fontSize: 'var(--ds-text-sm)' }}>
                  {member.role}
                </p>
              </div>
            </article>
          ))}
        </StaggerGroup>
      </div>
    </Section>
  );
}

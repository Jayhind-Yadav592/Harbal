import { useEffect, useState } from 'react';
import { Link, useLocation, useParams, useSearchParams } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { Button, PageHeroBanner, Reveal, Section } from '../design-system';
import type { SiteConfig } from '../config/siteConfig';
import {
  CATALOG_PRODUCTS,
  getCatalogProductBySlug,
  getCategoryById,
  getProductsByCategory,
  isValidCategoryId,
  type ProductCategoryId,
} from '../config/catalogData';
import {
  CATEGORY_SEO_META,
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  buildProductSchema,
  getProductExtendedOverview,
  getProductSeoDescription,
  getProductSeoTitle,
} from '../config/seoConfig';
import { PRIVACY_POLICY_DOC, TERMS_AND_CONDITIONS_DOC } from '../config/legalDocuments';
import { useI18n } from '../i18n/I18nContext';
import { getLocalizedCategory, getLocalizedProduct } from '../i18n/helpers';
import { SeoHead } from '../components/seo/SeoHead';
import {
  CatalogProductCard,
  CatalogSection,
  CraftedLivingSection,
  FaqSection,
  HerbaEyebrow,
  IngredientCardsSection,
  IngredientsSection,
  PromoBannerSection,
  StandardsSection,
} from '../components/sections/HerbaSections';

export function ProductsPage({ config }: { config: SiteConfig }) {
  const { t } = useI18n();
  const { categoryId: routeParamCategory } = useParams();
  const [searchParams] = useSearchParams();
  const queryCategory = searchParams.get('category');

  const resolvedInitialCategory: ProductCategoryId | 'all' = isValidCategoryId(
    routeParamCategory ?? null
  )
    ? (routeParamCategory as ProductCategoryId)
    : isValidCategoryId(queryCategory)
      ? queryCategory
      : 'all';

  const [selectedCategoryId, setSelectedCategoryId] = useState<ProductCategoryId | 'all'>(
    resolvedInitialCategory
  );

  useEffect(() => {
    setSelectedCategoryId(resolvedInitialCategory);
  }, [resolvedInitialCategory]);

  const activeCategory =
    selectedCategoryId === 'all' ? undefined : getCategoryById(selectedCategoryId);
  const categorySeo = activeCategory ? CATEGORY_SEO_META[activeCategory.id] : undefined;

  const seoTitle = categorySeo
    ? categorySeo.title
    : 'Herbal Products Catalogue (89 Formulations) | VANMOOL';
  const seoDescription = categorySeo
    ? categorySeo.description
    : 'Browse 89 standardized herbal capsules, tablets, powders, resins, and oils across 8 wellness categories at VANMOOL Herbal for wholesale and D2C inquiries.';
  const canonicalPath = activeCategory
    ? `/products/category/${activeCategory.id}`
    : '/products';

  const productCount = activeCategory
    ? getProductsByCategory(activeCategory.id).length
    : CATALOG_PRODUCTS.length;

  const breadcrumbItems = activeCategory
    ? [
        { name: 'Home', path: '/' },
        { name: 'Products', path: '/products' },
        { name: activeCategory.title, path: `/products/category/${activeCategory.id}` },
      ]
    : [
        { name: 'Home', path: '/' },
        { name: 'Products', path: '/products' },
      ];

  return (
    <>
      <SeoHead
        title={seoTitle}
        description={seoDescription}
        canonicalPath={canonicalPath}
        ogImage={activeCategory?.previewImage}
        schemas={[
          buildCollectionPageSchema(
            activeCategory ? activeCategory.title : 'VANMOOL Herbal Products Catalogue',
            seoDescription,
            canonicalPath,
            productCount
          ),
          buildBreadcrumbSchema(breadcrumbItems),
        ]}
      />
      <PageHeroBanner
        config={config}
        eyebrow={t.subpages.productsHeroEyebrow}
        title={activeCategory ? activeCategory.title : t.subpages.productsHeroTitle}
        description={categorySeo ? categorySeo.seoIntro : t.subpages.productsHeroDescription}
        breadcrumbCurrent={activeCategory ? activeCategory.shortLabel : t.subpages.productsBreadcrumb}
      />
      <CatalogSection
        routeCategoryId={resolvedInitialCategory}
        onCategoryChange={setSelectedCategoryId}
      />
      <PromoBannerSection />
      <StandardsSection />
    </>
  );
}

export function ProductDetailPage({ config }: { config: SiteConfig }) {
  const { t } = useI18n();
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

  const localized = getLocalizedProduct(t, product);
  const category = getCategoryById(product.categoryId);
  const categoryLoc = category ? getLocalizedCategory(t, category) : undefined;
  const activeMedia = product.gallery[selectedImageIdx] ?? product.gallery[0];
  const relatedProducts = getProductsByCategory(product.categoryId)
    .filter((candidate) => candidate.slug !== product.slug)
    .slice(0, 3);

  const productSchemas = [
    buildProductSchema(product, category),
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Products', path: '/products' },
      ...(category
        ? [{ name: category.title, path: `/products/category/${category.id}` }]
        : []),
      { name: product.name, path: `/products/${product.slug}` },
    ]),
  ];

  return (
    <>
      <SeoHead
        title={getProductSeoTitle(product)}
        description={getProductSeoDescription(product, category)}
        canonicalPath={`/products/${product.slug}`}
        ogType="product"
        ogImage={activeMedia.src}
        schemas={productSchemas}
      />
      <PageHeroBanner
        config={config}
        title={localized.name}
        breadcrumbCurrent={localized.name}
      />

      <Section surface="primary" padding="md">
        <div className="hb-standards-grid">
          <Reveal preset="fade-up" trigger="mount" durationMs={700}>
            <div className="hb-gallery-card">
              <div className="hb-gallery-stage">
                <img
                  src={activeMedia.src}
                  alt={
                    product.brand
                      ? `${localized.name} (${localized.packSize})`
                      : t.productDetail.galleryAlt(localized.name, localized.packSize)
                  }
                  width={1200}
                  height={1600}
                  className="hb-gallery-stage__photo"
                />
              </div>

              <div className="hb-gallery-thumbs" role="group" aria-label={t.productDetail.galleryAria}>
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
                    <img
                      src={media.src}
                      alt=""
                      width={1200}
                      height={1600}
                      loading="lazy"
                      className="hb-gallery-thumb__img"
                    />
                    <span>{t.productDetail.frontViewLabel}</span>
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal preset="fade-left" trigger="mount" delayMs={80}>
            <div className="ds-stack-md">
              {category && categoryLoc && (
                <Link to={`/products/category/${category.id}`} style={{ width: 'fit-content' }}>
                  <HerbaEyebrow label={categoryLoc.title} />
                </Link>
              )}

              <h2>Product Overview &amp; Specifications</h2>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                <span className="hb-inquiry-pill" style={{ fontSize: '0.95rem', padding: '0.4rem 0.9rem' }}>
                  {t.productDetail.inquireForPrice}
                </span>
                <span className="hb-benefit-pill">{localized.packSize}</span>
                <span className="hb-benefit-pill">{localized.dosageForm}</span>
              </div>

              <p className="hb-muted">{localized.summary}</p>
              <p className="hb-muted">{getProductExtendedOverview(product, category)}</p>

              <ul className="hb-checklist">
                <li>
                  <span className="hb-check-dot" aria-hidden="true">
                    <Check size={13} strokeWidth={3} />
                  </span>
                  <span>{t.productDetail.brandItem(product.brand ?? config.brand.name)}</span>
                </li>
                {categoryLoc && (
                  <li>
                    <span className="hb-check-dot" aria-hidden="true">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    <span>{t.productDetail.categoryItem(categoryLoc.title)}</span>
                  </li>
                )}
                <li>
                  <span className="hb-check-dot" aria-hidden="true">
                    <Check size={13} strokeWidth={3} />
                  </span>
                  <span>{t.productDetail.formItem(localized.labelSubtitle)}</span>
                </li>
                <li>
                  <span className="hb-check-dot" aria-hidden="true">
                    <Check size={13} strokeWidth={3} />
                  </span>
                  <span>{t.productDetail.packSizeItem(localized.packSize)}</span>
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
                    aria-label={t.productDetail.decreaseQty}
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
                    aria-label={t.productDetail.increaseQty}
                    onClick={() => setPackCount((c) => c + 1)}
                  >
                    +
                  </button>
                </div>

                <Button
                  to={`/contact?product=${encodeURIComponent(product.slug)}&qty=${packCount}`}
                  iconRight={<ArrowRight size={16} />}
                >
                  {t.productDetail.requestWholesaleQuote}
                </Button>
                <Button
                  to={category ? `/products/category/${category.id}` : '/products'}
                  variant="secondary"
                  iconRight={<ArrowRight size={16} />}
                >
                  {categoryLoc
                    ? t.productDetail.moreInCategory(categoryLoc.shortLabel)
                    : t.productDetail.allProducts}
                </Button>
                <Button to="/ingredients" variant="ghost">
                  Explore Botanical Ingredients
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {relatedProducts.length > 0 && categoryLoc && (
        <Section surface="secondary" padding="md">
          <div className="ds-stack-lg">
            <div className="hb-section-intro hb-section-intro--center">
              <HerbaEyebrow
                label={categoryLoc.shortLabel || t.productDetail.categorySelectionEyebrow}
                center
              />
              <h2>{t.productDetail.moreFromHeading(categoryLoc.title)}</h2>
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
  const { t } = useI18n();

  return (
    <>
      <SeoHead
        title="Botanical Ingredients & Standardized Extracts | VANMOOL"
        description="Explore standardized botanical ingredients used across VANMOOL formulations including Turmeric, Ashwagandha, Ginger Root, Moringa, Green Tea, and Black Pepper."
        canonicalPath="/ingredients"
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Ingredients', path: '/ingredients' },
          ]),
        ]}
      />
      <PageHeroBanner
        config={config}
        eyebrow={t.subpages.ingredientsHeroEyebrow}
        title={t.subpages.ingredientsHeroTitle}
        description={t.subpages.ingredientsHeroDescription}
        breadcrumbCurrent={t.subpages.ingredientsBreadcrumb}
      />
      <IngredientCardsSection />
      <IngredientsSection />
      <CraftedLivingSection />
      <StandardsSection />
    </>
  );
}

export function LegalPage({ config }: { config: SiteConfig }) {
  const { t } = useI18n();
  const { slug } = useParams();
  const isPrivacy = slug === 'privacy';
  const title = isPrivacy ? t.subpages.privacyTitle : t.subpages.termsTitle;
  const canonicalPath = isPrivacy ? '/legal/privacy' : '/legal/terms';
  const doc = isPrivacy ? PRIVACY_POLICY_DOC : TERMS_AND_CONDITIONS_DOC;

  return (
    <>
      <SeoHead
        title={`${title} | VANMOOL Herbal`}
        description={`Read the ${title} for the VANMOOL Herbal catalog and wholesale inquiry website.`}
        canonicalPath={canonicalPath}
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: title, path: canonicalPath },
          ]),
        ]}
      />
      <PageHeroBanner config={config} title={title} breadcrumbCurrent={title} />
      <Section surface="primary" padding="md" width="narrow">
        <div className="ds-stack-md">
          <p className="hb-muted" style={{ fontWeight: 600 }}>
            {doc.subtitle}
          </p>

          {doc.sections.flatMap((section, sIdx) =>
            section.paragraphs.map((paragraph, pIdx) => (
              <p key={`${sIdx}-${pIdx}`} className="hb-muted">
                {paragraph}
              </p>
            ))
          )}

          <p className="hb-muted">{doc.importantNote}</p>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', paddingTop: '0.5rem' }}>
            <Button to="/" variant="secondary" iconRight={<ArrowRight size={16} />}>
              {t.subpages.backToHome}
            </Button>
            <Button to="/contact" variant="outline">
              Contact Us
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}

interface ThankYouLocationState {
  customerName?: string;
  productName?: string;
  packSize?: string;
  qty?: number;
  inquiryText?: string;
  delivered?: boolean;
  emailSent?: boolean;
  whatsappSent?: boolean;
}

export function ThankYouPage({ config }: { config: SiteConfig }) {
  const location = useLocation();
  const state = (location.state as ThankYouLocationState | null) ?? null;
  const whatsappMessage = state?.inquiryText
    ? encodeURIComponent(state.inquiryText)
    : encodeURIComponent('Hello VANMOOL team, I would like to submit a product inquiry.');
  const whatsappHref = `${config.footer.contact.whatsappUrl}?text=${whatsappMessage}`;
  const isDelivered = Boolean(state?.delivered);

  const deliveryChannels = [
    state?.emailSent ? 'Email (info@prcsurgical.com)' : '',
    state?.whatsappSent ? 'WhatsApp' : '',
  ]
    .filter(Boolean)
    .join(' & ');

  return (
    <>
      <SeoHead
        title={isDelivered ? 'Inquiry Sent | VANMOOL Herbal' : 'Inquiry Prepared | VANMOOL Herbal'}
        description="Your VANMOOL Herbal inquiry confirmation and direct WhatsApp connect."
        canonicalPath="/thank-you"
        robots="noindex, nofollow"
      />
      <PageHeroBanner
        config={config}
        eyebrow="INQUIRY CONFIRMATION"
        title={isDelivered ? 'Inquiry Sent Successfully' : 'Your Inquiry Summary Is Ready'}
        description="Review your inquiry confirmation and connect directly with our team for wholesale or product support."
        breadcrumbCurrent="Thank You"
      />
      <Section surface="primary" padding="md" width="narrow">
        <div className="ds-stack-md" role="status" aria-live="polite">
          <HerbaEyebrow label="Next Steps" />
          <h2>
            {state?.customerName
              ? `Thank you, ${state.customerName}`
              : 'Thank You for Reaching Out'}
          </h2>
          <p className="hb-muted">
            {isDelivered
              ? `Your inquiry has been automatically dispatched to our PRC SURGICAL / VANMOOL Herbal desk via ${deliveryChannels}. You can also click below to start a live WhatsApp chat.`
              : 'Your inquiry details have been validated locally. Automated email/WhatsApp dispatch is not configured in this local preview, so please click below to send your inquiry directly via WhatsApp.'}
          </p>

          {state?.inquiryText && (
            <div className="ds-status-banner" style={{ color: 'var(--ds-color-text-primary)' }}>
              <strong>{isDelivered ? 'Submitted Inquiry:' : 'Prepared Inquiry:'}</strong>{' '}
              {state.inquiryText}
            </div>
          )}

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', paddingTop: '0.25rem' }}>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="ds-btn ds-btn--primary ds-btn--md"
            >
              {isDelivered ? 'Continue on WhatsApp →' : 'Send via WhatsApp →'}
            </a>
            <Button to="/products" variant="secondary" iconRight={<ArrowRight size={16} />}>
              Explore Products
            </Button>
            <Button to="/contact" variant="outline">
              Back to Contact
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}

export function NotFoundPage({ config }: { config: SiteConfig }) {
  const { t } = useI18n();

  return (
    <>
      <SeoHead
        title="404 — Page Not Found | VANMOOL Herbal"
        description="The requested page could not be found on VANMOOL Herbal."
        canonicalPath="/404"
        robots="noindex, nofollow"
      />
      <PageHeroBanner
        config={config}
        title={t.subpages.notFoundPageTitle}
        breadcrumbCurrent={t.subpages.notFoundBreadcrumb}
      />
      <Section surface="primary" padding="lg">
        <div style={{ textAlign: 'center', maxWidth: '34rem', marginInline: 'auto' }} className="ds-stack-md">
          <h2>{t.subpages.notFoundHeading}</h2>
          <p className="hb-muted">{t.subpages.notFoundBody}</p>
          <div>
            <Button to="/" iconRight={<ArrowRight size={16} />}>
              {t.subpages.backToHome}
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}

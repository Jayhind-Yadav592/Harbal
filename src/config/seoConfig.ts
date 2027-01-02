import type { CatalogProduct, ProductCategory, ProductCategoryId } from './catalogData';
import type { SiteConfig } from './siteConfig';

const LOCAL_FALLBACK_ORIGIN = 'http://127.0.0.1:5173';

export interface CategorySeoMeta {
  title: string;
  description: string;
  seoIntro: string;
  keywords: string[];
}

export const CATEGORY_SEO_META: Record<ProductCategoryId, CategorySeoMeta> = {
  'joint-bone-ortho': {
    title: 'Joint, Bone & Ortho Herbal Care | VANMOOL',
    description:
      'Explore VANMOOL Joint, Bone & Ortho herbal formulations including Calcium D3, Joint Care, Jointex, and Ortho Care for B2B wholesale and D2C wellness inquiries.',
    seoIntro:
      'Browse standardized herbal capsules, tablets, caplets, and topical gels formulated to support everyday joint comfort, bone nutrition, and mobility routines.',
    keywords: [
      'joint care herbal capsules',
      'bone health herbal supplements',
      'Ayurvedic ortho care wholesale',
      'Calcium D3 herbal tablets',
    ],
  },
  'diabetes-blood-sugar': {
    title: 'Diabetes & Metabolic Herbal Care | VANMOOL',
    description:
      'Discover VANMOOL Diabetes & Metabolic Care botanical capsules and powders crafted for daily metabolic wellness support. Available for wholesale and D2C inquiries.',
    seoIntro:
      'Explore herbal capsules and traditional botanical powders designed for balanced metabolic wellness and daily nutritional support.',
    keywords: [
      'metabolic care herbal supplements',
      'blood sugar support herbal powder',
      'Ayurvedic metabolic wellness wholesale',
    ],
  },
  'weight-fitness': {
    title: 'Weight Management & Fitness Herbal Range | VANMOOL',
    description:
      'Shop VANMOOL Weight Management & Fitness herbal capsules, green tea tablets, and nutrition powders for balanced energy and active lifestyle inquiries.',
    seoIntro:
      'Discover plant-based capsules, herbal powders, and nutritional blends tailored for everyday fitness, active living, and weight management routines.',
    keywords: [
      'herbal weight management capsules',
      'plant protein herbal powder',
      'green tea tablets wholesale',
      'fitness herbal supplements India',
    ],
  },
  'men-vitality': {
    title: "Men's Vitality & Endurance Herbal Care | VANMOOL",
    description:
      "Explore VANMOOL Men's Vitality & Endurance formulations including Shilajit Pure Resin, KSM-66 Ashwagandha, and stamina capsules for wholesale and D2C.",
    seoIntro:
      'Standardized herbal resins and botanical capsules crafted to support daily energy, endurance, and male vitality routines.',
    keywords: [
      'Shilajit Pure Resin 20g',
      'KSM-66 Ashwagandha capsules',
      'men vitality herbal supplements',
      'Ayurvedic stamina capsules wholesale',
    ],
  },
  'women-wellness': {
    title: "Women's Herbal Wellness Formulations | VANMOOL",
    description:
      "Browse VANMOOL Women's Wellness herbal capsules, multivitamins, and liquid tonics crafted for balanced daily nutrition and cycle wellness support.",
    seoIntro:
      'Thoughtfully formulated botanical capsules, multivitamins, and herbal liquids supporting everyday nutritional balance and women’s wellness.',
    keywords: [
      'women wellness herbal capsules',
      'herbal multivitamin for women',
      'Ayurvedic women care wholesale',
    ],
  },
  'immunity-detox': {
    title: 'Immunity, Detox & Botanical Supplements | VANMOOL',
    description:
      'Explore 31 Immunity, Detox & Botanical formulations including Curcumin, Moringa, Tulsi Drops, Sea Buckthorn, and Daily Detox for wholesale & D2C.',
    seoIntro:
      'Our largest botanical range featuring standardized single-herb extracts, daily detox blends, avaleha, drops, and herbal tablets for year-round wellness.',
    keywords: [
      'herbal immunity supplements wholesale',
      'Curcumin Bioperine capsules',
      'Moringa herbal capsules India',
      'botanical detox supplements',
    ],
  },
  'organ-specialty': {
    title: 'Organ, Eye, Brain & Heart Herbal Care | VANMOOL',
    description:
      'Browse VANMOOL Organ, Eye, Brain & Heart herbal supplements including Omega 3-6-9, Brain Gain, Heart Care, and Liver Care for wholesale inquiries.',
    seoIntro:
      'Targeted botanical capsules, tablets, and herbal liquids supporting heart, liver, kidney, eye, cognitive, and digestive wellness routines.',
    keywords: [
      'organ care herbal capsules',
      'Omega 3-6-9 herbal capsules',
      'liver care Ayurvedic supplements',
      'brain and heart herbal wellness',
    ],
  },
  'general-hair-specialty': {
    title: 'Daily Essentials, Hair & Specialty Care | VANMOOL',
    description:
      'Discover VANMOOL Daily Essentials, Hair & Specialty herbal oils, multivitamins, powders, and topical creams for B2B wholesale and D2C orders.',
    seoIntro:
      'Everyday botanical oils, multivitamin tablets, herbal powders, and specialty topical formulations crafted for daily care.',
    keywords: [
      'herbal hair growth oil wholesale',
      'daily essential herbal supplements',
      'men multivitamin herbal tablets',
    ],
  },
};

function readConfiguredSiteUrl(): string | undefined {
  const viteVal = import.meta.env.VITE_SITE_URL?.trim();
  if (viteVal) return viteVal;
  const maybeProcess = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process;
  if (maybeProcess?.env?.VITE_SITE_URL) {
    return maybeProcess.env.VITE_SITE_URL.trim() || undefined;
  }
  return undefined;
}

function getConfiguredBasePath(): string {
  const envUrl = readConfiguredSiteUrl();
  if (envUrl) {
    try {
      const parsedPath = new URL(envUrl).pathname.replace(/\/+$/, '');
      if (parsedPath && parsedPath !== '/') {
        return parsedPath;
      }
    } catch {
      // Fall back to Vite BASE_URL when VITE_SITE_URL is not a full URL.
    }
  }
  const viteBase = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
  return viteBase === '/' ? '' : viteBase;
}

export function getSiteOrigin(): string {
  const envUrl = readConfiguredSiteUrl();
  if (envUrl) {
    try {
      return new URL(envUrl).origin;
    } catch {
      return envUrl.replace(/\/+$/, '');
    }
  }
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin.replace(/\/+$/, '');
  }
  return LOCAL_FALLBACK_ORIGIN;
}

export function buildCanonicalUrl(pathname: string): string {
  const basePath = getConfiguredBasePath();
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const strippedPath =
    basePath && (cleanPath === basePath || cleanPath.startsWith(`${basePath}/`))
      ? cleanPath.slice(basePath.length) || '/'
      : cleanPath;
  const normalizedPath = strippedPath === '/' ? '' : strippedPath.replace(/\/+$/, '');
  if (!normalizedPath) {
    return `${getSiteOrigin()}${basePath}/`;
  }
  return `${getSiteOrigin()}${basePath}${normalizedPath}`;
}

export function toAbsoluteAssetUrl(assetPath: string): string {
  if (/^https?:\/\//i.test(assetPath)) return assetPath;
  const basePath = getConfiguredBasePath();
  const normalized = assetPath.startsWith('/') ? assetPath : `/${assetPath}`;
  if (basePath && normalized.startsWith(`${basePath}/`)) {
    return `${getSiteOrigin()}${normalized}`;
  }
  return `${getSiteOrigin()}${basePath}${normalized}`;
}

function formatBrandProductName(product: CatalogProduct): string {
  const brandLabel = product.brand ?? 'VANMOOL';
  if (product.name.toLowerCase().startsWith(brandLabel.toLowerCase())) {
    return product.name;
  }
  return `${brandLabel} ${product.name}`;
}

export function getProductSeoTitle(product: CatalogProduct): string {
  const baseName = formatBrandProductName(product);
  const full = `${baseName} (${product.packSize}) | VANMOOL`;
  if (full.length <= 65) return full;
  const short = `${baseName} | VANMOOL`;
  return short.length <= 65 ? short : `${baseName.slice(0, 52).trimEnd()}… | VANMOOL`;
}

export function getProductSeoDescription(
  product: CatalogProduct,
  category?: ProductCategory
): string {
  const displayName = formatBrandProductName(product);
  const categoryName = category?.title ?? 'Herbal Wellness';
  return `${displayName} (${product.packSize}, ${product.dosageForm}) in ${categoryName}. Available for B2B wholesale and D2C product inquiries at VANMOOL Herbal.`;
}

export function getProductExtendedOverview(
  product: CatalogProduct,
  category?: ProductCategory
): string {
  const displayName = formatBrandProductName(product);
  const categoryName = category?.title ?? 'Herbal Wellness';
  if (product.brand) {
    return `${displayName} is presented in a ${product.packSize} ${product.dosageForm.toLowerCase()} format under our ${categoryName} collection. Detailed product sheets, batch specifications, and wholesale or D2C supply terms are provided directly upon inquiry.`;
  }
  return `Formulated under the VANMOOL ${categoryName} line, ${product.name} is supplied in a standardized ${product.packSize} ${product.dosageForm.toLowerCase()} pack for consistent B2B wholesale and direct wellness inquiries.`;
}

export function buildOrganizationSchema(config: SiteConfig, logoOrHeroUrl?: string) {
  const siteUrl = buildCanonicalUrl('/');
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: config.brand.name,
    url: siteUrl,
    ...(logoOrHeroUrl ? { image: toAbsoluteAssetUrl(logoOrHeroUrl) } : {}),
    email: config.footer.contact.email,
    telephone: config.footer.contact.phone,
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'IN',
    },
    sameAs: config.header.socialLinks.map((s) => s.href),
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: config.footer.contact.phone,
        email: config.footer.contact.email,
        contactType: 'sales',
        availableLanguage: ['English'],
      },
    ],
  };
}

export function buildWebSiteSchema(config: SiteConfig) {
  const siteUrl = buildCanonicalUrl('/');
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: `${config.brand.name} Herbal Wellness`,
    url: siteUrl,
  };
}

export function buildBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path),
    })),
  };
}

export function buildProductSchema(
  product: CatalogProduct,
  category?: ProductCategory
) {
  const brandName = product.brand ?? 'VANMOOL';
  const productUrl = buildCanonicalUrl(`/products/${product.slug}`);
  const properties: Array<{ '@type': 'PropertyValue'; name: string; value: string }> = [
    { '@type': 'PropertyValue', name: 'Pack Size', value: product.packSize },
    { '@type': 'PropertyValue', name: 'Dosage Form', value: product.dosageForm },
  ];
  if (product.sourceCode) {
    properties.push({
      '@type': 'PropertyValue',
      name: 'Reference Code',
      value: product.sourceCode,
    });
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    sku: product.sourceCode ?? product.slug,
    url: productUrl,
    image: [toAbsoluteAssetUrl(product.mainImage)],
    description: getProductSeoDescription(product, category),
    category: category?.title ?? 'Herbal Wellness',
    brand: {
      '@type': 'Brand',
      name: brandName,
    },
    additionalProperty: properties,
    potentialAction: {
      '@type': 'CommunicateAction',
      target: buildCanonicalUrl(`/contact?product=${encodeURIComponent(product.slug)}&qty=1`),
      name: 'Request Wholesale Quote',
    },
  };
}

export function buildCollectionPageSchema(
  name: string,
  description: string,
  path: string,
  itemCount: number
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name,
    description,
    url: buildCanonicalUrl(path),
    numberOfItems: itemCount,
  };
}

export function buildFaqSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

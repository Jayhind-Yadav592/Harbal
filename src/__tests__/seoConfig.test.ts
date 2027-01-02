import { describe, expect, it } from 'vitest';
import {
  CATEGORY_SEO_META,
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  buildOrganizationSchema,
  buildProductSchema,
  getProductSeoDescription,
  getProductSeoTitle,
} from '../config/seoConfig';
import {
  CATALOG_PRODUCTS,
  PRODUCT_CATEGORIES,
  getCatalogProductBySlug,
  getCategoryById,
} from '../config/catalogData';
import { defaultSiteConfig } from '../config/siteConfig';

describe('seoConfig coverage and schema builders', () => {
  it('defines SEO metadata for every one of the 8 product categories', () => {
    expect(PRODUCT_CATEGORIES).toHaveLength(8);
    for (const cat of PRODUCT_CATEGORIES) {
      const meta = CATEGORY_SEO_META[cat.id];
      expect(meta).toBeDefined();
      expect(meta.title.length).toBeGreaterThan(15);
      expect(meta.title.length).toBeLessThanOrEqual(65);
      expect(meta.description.length).toBeGreaterThan(60);
      expect(meta.seoIntro.length).toBeGreaterThan(30);
    }
  });

  it('generates unique SEO titles and non-duplicated brand descriptions for all 89 products', () => {
    const titles = new Set<string>();
    for (const product of CATALOG_PRODUCTS) {
      const cat = getCategoryById(product.categoryId);
      const title = getProductSeoTitle(product);
      const desc = getProductSeoDescription(product, cat);

      expect(title.length).toBeLessThanOrEqual(65);
      expect(titles.has(title)).toBe(false);
      titles.add(title);

      expect(desc).not.toContain('Elements Wellness Elements Wellness');
      expect(desc).not.toContain('VANMOOL VANMOOL');
    }
    expect(titles.size).toBe(89);
  });

  it('builds compliant Product, Organization, CollectionPage, and BreadcrumbList schemas without fake offers or ratings', () => {
    const shilajit = getCatalogProductBySlug('shilajit-pure-resin')!;
    const cat = getCategoryById(shilajit.categoryId)!;
    const productSchema = buildProductSchema(shilajit, cat) as Record<string, unknown>;
    expect(productSchema['@type']).toBe('Product');
    expect((productSchema.brand as { name: string }).name).toBe('VANMOOL');
    expect(productSchema.offers).toBeUndefined();
    expect(productSchema.aggregateRating).toBeUndefined();
    expect(productSchema.review).toBeUndefined();
    expect(Array.isArray(productSchema.additionalProperty)).toBe(true);
    expect((productSchema.potentialAction as { '@type': string })['@type']).toBe('CommunicateAction');

    const orgSchema = buildOrganizationSchema(defaultSiteConfig);
    expect(orgSchema['@type']).toBe('Organization');
    expect(orgSchema.email).toBe('info@prcsurgical.com');

    const collectionSchema = buildCollectionPageSchema(
      cat.title,
      cat.description,
      `/products/category/${cat.id}`,
      5
    );
    expect(collectionSchema['@type']).toBe('CollectionPage');
    expect(collectionSchema.numberOfItems).toBe(5);

    const crumbs = buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Products', path: '/products' },
    ]);
    expect(crumbs.itemListElement).toHaveLength(2);
    expect(crumbs.itemListElement[0].position).toBe(1);
  });
});

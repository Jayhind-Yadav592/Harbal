import { useEffect } from 'react';
import { buildCanonicalUrl, toAbsoluteAssetUrl } from '../../config/seoConfig';
import { safeJsonLdStringify } from '../../utils/security';
import defaultOgImage from '../../assets/products/vanmool-shilajit-hero-green.webp';
import { useSsrHeadCollector } from './SsrHeadContext';

export interface SeoHeadProps {
  title: string;
  description: string;
  canonicalPath: string;
  robots?: 'index, follow' | 'noindex, nofollow';
  ogType?: 'website' | 'product' | 'article';
  ogImage?: string;
  schemas?: Array<Record<string, unknown>>;
}

function upsertMeta(attrName: 'name' | 'property', attrValue: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attrName}="${attrValue}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function SeoHead({
  title,
  description,
  canonicalPath,
  robots = 'index, follow',
  ogType = 'website',
  ogImage,
  schemas = [],
}: SeoHeadProps) {
  const canonicalUrl = buildCanonicalUrl(canonicalPath);
  const absoluteImage = toAbsoluteAssetUrl(ogImage ?? defaultOgImage);
  const serializedSchemas = JSON.stringify(schemas);
  const ssrCollector = useSsrHeadCollector();

  if (ssrCollector) {
    ssrCollector.head = {
      title,
      description,
      canonicalUrl,
      robots,
      ogType,
      ogImage: absoluteImage,
      schemas,
    };
  }

  useEffect(() => {
    if (typeof document === 'undefined') return;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', robots);
    upsertCanonical(canonicalUrl);

    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:site_name', 'VANMOOL');
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', absoluteImage);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', absoluteImage);

    document.head
      .querySelectorAll('script[data-seo-jsonld="true"]')
      .forEach((node) => node.remove());

    const parsed = JSON.parse(serializedSchemas) as Array<Record<string, unknown>>;
    parsed.forEach((schemaObj) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo-jsonld', 'true');
      script.textContent = safeJsonLdStringify(schemaObj);
      document.head.appendChild(script);
    });
  }, [title, description, robots, canonicalUrl, ogType, absoluteImage, serializedSchemas]);

  return null;
}

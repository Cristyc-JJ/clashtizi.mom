import { SITE_CONFIG } from './site';
import type { BreadcrumbItem } from '@components/Navigation/Breadcrumbs.astro';

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_CONFIG.brandName,
    alternateName: SITE_CONFIG.brandEn,
    url: SITE_CONFIG.siteUrl,
    inLanguage: 'zh-CN',
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_CONFIG.siteUrl}/search/?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  const list = [
    {
      '@type': 'ListItem',
      position: 1,
      name: '首页',
      item: `${SITE_CONFIG.siteUrl}/`,
    },
    ...items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 2,
      name: item.label,
      ...(item.href ? { item: new URL(item.href, SITE_CONFIG.siteUrl).toString() } : {}),
    })),
  ];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: list,
  };
}

export function buildFaqSchema(faqs: { q: string; a: string }[]) {
  if (!faqs.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a,
      },
    })),
  };
}

export function buildCollectionSchema(name: string, description: string, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name,
    description,
    url: new URL(path, SITE_CONFIG.siteUrl).toString(),
    inLanguage: 'zh-CN',
  };
}

export function buildItemListSchema(name: string, items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      url: new URL(item.url, SITE_CONFIG.siteUrl).toString(),
    })),
  };
}

export function buildArticleSchema(opts: {
  title: string;
  description: string;
  path: string;
  publishedAt: string;
  updatedAt: string;
  category: string;
  schemaType?: 'Article' | 'HowTo';
}) {
  const base = {
    '@context': 'https://schema.org',
    '@type': opts.schemaType === 'HowTo' ? 'HowTo' : 'Article',
    headline: opts.title,
    name: opts.title,
    description: opts.description,
    url: new URL(opts.path, SITE_CONFIG.siteUrl).toString(),
    inLanguage: 'zh-CN',
    datePublished: opts.publishedAt,
    dateModified: opts.updatedAt,
    articleSection: opts.category,
    author: {
      '@type': 'Organization',
      name: `${SITE_CONFIG.brandName}编辑部`,
      url: SITE_CONFIG.siteUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.siteUrl,
    },
  };
  return base;
}

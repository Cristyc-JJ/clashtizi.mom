import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { AIRPORT_BRANDS } from '@data/brands/index';
import { SITE_CONFIG } from '@data/site';

interface SitemapEntry {
  loc: string;
  lastmod: string;
  changefreq: string;
  priority: string;
}

export const GET: APIRoute = async () => {
  const base = SITE_CONFIG.siteUrl.replace(/\/$/, '');
  const today = SITE_CONFIG.lastUpdated;

  const staticRoutes: { path: string; priority: string; changefreq: string }[] = [
    { path: '/', priority: '1.0', changefreq: 'daily' },
    { path: '/2026/', priority: '0.9', changefreq: 'weekly' },
    { path: '/ladder/', priority: '0.9', changefreq: 'weekly' },
    { path: '/airport-recommendation/', priority: '0.9', changefreq: 'weekly' },
    { path: '/airport-ranking/', priority: '0.9', changefreq: 'weekly' },
    { path: '/clash-airport/', priority: '0.9', changefreq: 'weekly' },
    { path: '/brands/', priority: '0.9', changefreq: 'weekly' },
    { path: '/stable-airport/', priority: '0.8', changefreq: 'weekly' },
    { path: '/cheap-airport/', priority: '0.8', changefreq: 'weekly' },
    { path: '/clients/', priority: '0.8', changefreq: 'weekly' },
    { path: '/clash-guide/', priority: '0.8', changefreq: 'weekly' },
    { path: '/network/', priority: '0.8', changefreq: 'weekly' },
    { path: '/wiki/', priority: '0.8', changefreq: 'weekly' },
    { path: '/learn/', priority: '0.8', changefreq: 'weekly' },
    { path: '/fix/', priority: '0.8', changefreq: 'weekly' },
    { path: '/faq/', priority: '0.8', changefreq: 'weekly' },
    { path: '/search/', priority: '0.6', changefreq: 'weekly' },
    { path: '/about/', priority: '0.6', changefreq: 'monthly' },
    { path: '/contact/', priority: '0.5', changefreq: 'monthly' },
    { path: '/privacy/', priority: '0.4', changefreq: 'monthly' },
    { path: '/disclaimer/', priority: '0.4', changefreq: 'monthly' },
    { path: '/sitemap/', priority: '0.5', changefreq: 'weekly' },
  ];

  const entries: SitemapEntry[] = staticRoutes.map((r) => ({
    loc: `${base}${r.path}`,
    lastmod: today,
    changefreq: r.changefreq,
    priority: r.priority,
  }));

  for (const brand of AIRPORT_BRANDS) {
    entries.push({
      loc: `${base}/brands/${brand.slug}/`,
      lastmod: brand.lastVerifiedAt || today,
      changefreq: 'weekly',
      priority: brand.recommendationLevel === '主推' ? '0.9' : '0.8',
    });
  }

  const articles = await getCollection('articles');
  for (const art of articles) {
    entries.push({
      loc: `${base}/articles/${art.id}/`,
      lastmod: art.data.updatedAt || today,
      changefreq: 'weekly',
      priority: art.data.articleType === 'pillar' ? '0.9' : '0.7',
    });
  }

  const urlsXml = entries
    .map(
      (e) => `  <url>
    <loc>${e.loc}</loc>
    <lastmod>${e.lastmod}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};

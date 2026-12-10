import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { BRANDS } from '@/data/brands';
import { SITE } from '@/data/site';

interface SitemapEntry {
  path: string;
  lastmod: string;
  changefreq: string;
  priority: string;
}

export async function GET(_context: APIContext) {
  const articles = (await getCollection('articles')).sort((a, b) => a.data.order - b.data.order);
  const today = SITE.updatedDate;

  const staticRoutes: SitemapEntry[] = [
    { path: '/', lastmod: today, changefreq: 'daily', priority: '1.0' },
    { path: '/vpn-ranking/', lastmod: today, changefreq: 'daily', priority: '0.95' },
    { path: '/vpn-recommend/', lastmod: today, changefreq: 'weekly', priority: '0.9' },
    { path: '/vpn-airports/', lastmod: today, changefreq: 'weekly', priority: '0.9' },
    { path: '/vpn-ladders/', lastmod: today, changefreq: 'weekly', priority: '0.9' },
    { path: '/vpn-plans/', lastmod: today, changefreq: 'weekly', priority: '0.9' },
    { path: '/vpn-comparison/', lastmod: today, changefreq: 'weekly', priority: '0.85' },
    { path: '/vpn-nodes/', lastmod: today, changefreq: 'weekly', priority: '0.85' },
    { path: '/brands/', lastmod: today, changefreq: 'weekly', priority: '0.85' },
    { path: '/clients/', lastmod: today, changefreq: 'weekly', priority: '0.8' },
    { path: '/tutorials/', lastmod: today, changefreq: 'weekly', priority: '0.85' },
    { path: '/knowledge/', lastmod: today, changefreq: 'weekly', priority: '0.8' },
    { path: '/faq/', lastmod: today, changefreq: 'weekly', priority: '0.8' },
    { path: '/troubleshooting/', lastmod: today, changefreq: 'weekly', priority: '0.8' },
    { path: '/search/', lastmod: today, changefreq: 'monthly', priority: '0.5' },
    { path: '/about/', lastmod: today, changefreq: 'monthly', priority: '0.4' },
    { path: '/contact/', lastmod: today, changefreq: 'monthly', priority: '0.4' },
    { path: '/privacy/', lastmod: today, changefreq: 'yearly', priority: '0.3' },
    { path: '/terms/', lastmod: today, changefreq: 'yearly', priority: '0.3' },
    { path: '/disclaimer/', lastmod: today, changefreq: 'yearly', priority: '0.3' },
  ];

  const topicSlugs = ['stable', 'high-speed', 'value', 'cheap', 'monthly', 'annual', 'iplc', 'iepl'];
  const topicRoutes: SitemapEntry[] = topicSlugs.map((slug) => ({
    path: `/vpn/${slug}/`,
    lastmod: today,
    changefreq: 'weekly',
    priority: '0.85',
  }));

  const brandRoutes: SitemapEntry[] = BRANDS.map((b) => ({
    path: `/brands/${b.slug}/`,
    lastmod: b.verifiedDate || today,
    changefreq: 'weekly',
    priority: '0.85',
  }));

  const articleRoutes: SitemapEntry[] = articles.map((a) => ({
    path: `/tutorials/${a.slug}/`,
    lastmod: a.data.updatedDate || today,
    changefreq: 'monthly',
    priority: a.data.isPillar ? '0.85' : '0.75',
  }));

  const allEntries = [...staticRoutes, ...topicRoutes, ...brandRoutes, ...articleRoutes];

  const urlsXml = allEntries
    .map(
      (item) => `  <url>
    <loc>${SITE.url}${item.path}</loc>
    <lastmod>${item.lastmod}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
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
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}

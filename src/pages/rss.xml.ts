import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '@/data/site';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const articles = (await getCollection('articles')).sort((a, b) => a.data.order - b.data.order);
  return rss({
    title: `${SITE.brandEn}｜${SITE.brandZh}`,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items: articles.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: new Date(post.data.publishedDate),
      link: `/tutorials/${post.slug}/`,
    })),
    customData: '<language>zh-cn</language>',
  });
}

import { defineCollection, z } from 'astro:content';

const articles = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['支柱指南', '选购与套餐', '线路与节点', '客户端教程', '故障排查', 'AI与流媒体']),
    isPillar: z.boolean().default(false),
    isHowTo: z.boolean().default(false),
    publishedDate: z.string(),
    updatedDate: z.string(),
    keywords: z.array(z.string()),
    relatedSlugs: z.array(z.string()).default([]),
    order: z.number(),
  }),
});

export const collections = { articles };

import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum([
      '梯子推荐',
      '机场推荐',
      'Clash机场',
      '品牌档案',
      '客户端教程',
      '网络指南',
      '故障课堂',
    ]),
    articleType: z.enum(['pillar', 'comparison', 'brand', 'tutorial', 'network', 'troubleshooting']),
    tags: z.array(z.string()).default([]),
    primaryKeyword: z.string(),
    publishedAt: z.string(),
    updatedAt: z.string(),
    readingMinutes: z.number().default(8),
    verificationStatus: z.string().default('资料核实中 / 实测持续更新'),
    sourceNote: z.string().default('Clash梯子编辑部整理与公开协议文档核对'),
    directAnswer: z.string(),
    featured: z.boolean().default(false),
    popularRank: z.number().optional(),
    brandSlug: z.string().optional(),
    schemaType: z.enum(['Article', 'HowTo']).default('Article'),
    faqs: z
      .array(
        z.object({
          q: z.string(),
          a: z.string(),
        })
      )
      .default([]),
  }),
});

export const collections = { articles };

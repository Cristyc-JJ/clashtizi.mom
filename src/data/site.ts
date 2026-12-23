export const SITE_CONFIG = {
  brandName: 'Clash梯子',
  brandEn: 'CLASH TIZI',
  domain: 'clashtizi.mom',
  siteUrl: 'https://clashtizi.mom',
  tagline: 'Manga Minimal · 2026梯子推荐、机场推荐、Clash机场评测与网络技术知识库',
  description:
    'Clash梯子（clashtizi.mom）为你整理2026梯子推荐、机场推荐、Clash机场评测、12家机场品牌数据库、Clash Verge Rev与Mihomo客户端教程及网络故障排查指南。',
  language: 'zh-CN',
  locale: 'zh_CN',
  /**
   * 索引环境控制开关：
   * - true：开发预览阶段，全站输出 noindex, nofollow，防止未上线预览版被搜索引擎抓取。
   * - false：正式上线 Cloudflare Pages 时切换为 false，自动放开全站索引。
   */
  isPreviewMode: false,
  /** 上线验证预留位（待正式上线配置 Google Search Console / Bing Webmaster Tools 时填入） */
  googleSiteVerification: '',
  bingSiteVerification: '',
  indexNowKey: '40d8c11cd75c4374973918ca0e57971b',
  lastUpdated: '2026-12-09',
  contactEmail: 'hello@clashtizi.mom',
  mascotName: '梯梯 TiTi',
} as const;

export interface NavChild {
  label: string;
  href: string;
  desc?: string;
}

export interface NavItem {
  label: string;
  href: string;
  accent: 'peach' | 'mint' | 'lavender' | 'sky';
  children: NavChild[];
}

export const PRIMARY_NAV: NavItem[] = [
  {
    label: '梯子推荐',
    href: '/ladder/',
    accent: 'peach',
    children: [
      { label: '2026梯子推荐', href: '/2026/', desc: '2026年度梯子选购核心专题' },
      { label: '稳定梯子推荐', href: '/stable-airport/', desc: '注重晚高峰可用性的方案梳理' },
      { label: '高速梯子推荐', href: '/articles/2026-fast-ladder-recommendation/', desc: '流媒体与大带宽使用场景说明' },
      { label: '便宜梯子推荐', href: '/cheap-airport/', desc: '轻度预算与高性价比套餐分析' },
      { label: '梯子排行榜', href: '/airport-ranking/', desc: '多维度透明对比榜单与评测标准' },
      { label: '梯子选择指南', href: '/articles/2026-ladder-recommendation-guide/', desc: '从需求到线路的完整选购方法论' },
    ],
  },
  {
    label: '机场推荐',
    href: '/airport-recommendation/',
    accent: 'mint',
    children: [
      { label: '机场推荐', href: '/airport-recommendation/', desc: '机场推荐专题与横向选型指南' },
      { label: '机场排行榜', href: '/airport-ranking/', desc: '品牌档案汇总与客观指标说明' },
      { label: '机场品牌评测', href: '/brands/', desc: '8大首批机场品牌完整资料库' },
      { label: '机场价格比较', href: '/brands/#compare', desc: '静态套餐结构与计费周期对照' },
      { label: '月付机场', href: '/articles/monthly-airport-recommendation/', desc: '灵活试错与短期使用的月付策略' },
      { label: '年付机场', href: '/articles/yearly-airport-guide/', desc: '年付套餐风险控制与核查清单' },
      { label: '不限时流量机场', href: '/articles/unlimited-time-traffic-airport/', desc: '按量计费与低频备用方案解析' },
    ],
  },
  {
    label: 'Clash机场',
    href: '/clash-airport/',
    accent: 'lavender',
    children: [
      { label: 'Clash机场推荐', href: '/clash-airport/', desc: '原生支持Clash/Mihomo订阅专题' },
      { label: 'Clash机场排行榜', href: '/airport-ranking/#clash-rank', desc: 'Clash兼容性与规则适配对照' },
      { label: 'Mihomo机场', href: '/articles/how-to-choose-mihomo-airport/', desc: 'Mihomo内核新协议支持说明' },
      { label: 'Clash订阅机场', href: '/articles/2026-clash-airport-recommendation/', desc: 'Clash订阅配置与选型深度指南' },
      { label: 'Clash机场选择指南', href: '/articles/clash-airport-vs-normal-airport/', desc: 'Clash机场与普通机场核心差异' },
    ],
  },
  {
    label: '客户端',
    href: '/clients/',
    accent: 'sky',
    children: [
      { label: 'Clash Verge Rev', href: '/articles/windows-11-clash-verge-rev-install/', desc: 'Windows 11 安装与基础配置' },
      { label: 'FlClash', href: '/articles/flclash-install-and-usage/', desc: '跨平台轻量化 Mihomo 客户端' },
      { label: 'Clash Mi', href: '/articles/clash-mi-usage-guide/', desc: '简洁直观的桌面与移动端工具' },
      { label: 'Shadowrocket', href: '/articles/iphone-shadowrocket-subscription-import/', desc: 'iPhone / iPad 订阅导入指南' },
      { label: '客户端安装', href: '/clients/', desc: '全平台客户端选型与下载指引' },
      { label: '订阅导入教程', href: '/clash-guide/', desc: '从零完成 Clash 入门与订阅导入' },
    ],
  },
  {
    label: '网络指南',
    href: '/network/',
    accent: 'mint',
    children: [
      { label: '网络知识百科', href: '/wiki/', desc: '10大网络术语与底层原理解析' },
      { label: '网络协议', href: '/learn/', desc: '代理协议与传输机制系统知识' },
      { label: 'IPLC与IEPL', href: '/articles/iplc-iepl-relay-difference/', desc: '专线与中转线路技术原理对比' },
      { label: '中转线路', href: '/articles/iplc-iepl-relay-difference/#relay', desc: '国内中转入口与跨境链路详解' },
      { label: '节点知识', href: '/articles/latency-packet-loss-vs-speed/', desc: '延迟、丢包率与实际吞吐关系' },
      { label: '流量倍率', href: '/articles/airport-traffic-multiplier-bandwidth-guide/', desc: '套餐流量、倍率与带宽计算方式' },
      { label: 'DNS知识', href: '/articles/dns-issues-and-resolution/', desc: 'Fake-IP、Redir-Host与DNS防泄漏' },
      { label: '网络基础知识', href: '/network/', desc: '系统化网络原理与术语百科' },
    ],
  },
  {
    label: '故障课堂',
    href: '/fix/',
    accent: 'peach',
    children: [
      { label: '节点超时', href: '/articles/clash-node-timeout-fix/', desc: 'Timeout 超时与连不通逐项排查' },
      { label: '订阅失败', href: '/articles/clash-subscription-import-failed/', desc: '导入报错、格式异常与链接修复' },
      { label: 'TUN故障', href: '/articles/tun-virtual-nic-not-working/', desc: '服务模式、虚拟网卡与权限处理' },
      { label: '网络异常', href: '/articles/clash-system-proxy-cannot-connect/', desc: '系统代理冲突与端口占用解决' },
      { label: 'DNS故障', href: '/articles/dns-issues-and-resolution/', desc: '网页打不开与解析污染排查' },
      { label: 'AI连接问题', href: '/articles/chatgpt-gemini-connection-troubleshooting/', desc: 'ChatGPT / Gemini 地区与风控排查' },
    ],
  },
];

export const FOOTER_COLUMNS = {
  coreNav: [
    { label: '梯子推荐', href: '/ladder/' },
    { label: '2026梯子推荐', href: '/2026/' },
    { label: '机场推荐', href: '/airport-recommendation/' },
    { label: 'Clash机场', href: '/clash-airport/' },
    { label: '客户端教程', href: '/clients/' },
    { label: '网络指南', href: '/network/' },
    { label: '故障课堂', href: '/fix/' },
  ],
  resources: [
    { label: '12家机场品牌大全', href: '/brands/' },
    { label: '网络知识百科', href: '/wiki/' },
    { label: '常见问题 FAQ', href: '/faq/' },
    { label: '可信度与关于我们', href: '/about/' },
    { label: '联系我们', href: '/contact/' },
    { label: '隐私政策', href: '/privacy/' },
    { label: '免责声明', href: '/disclaimer/' },
    { label: '网站地图', href: '/sitemap/' },
  ],
};

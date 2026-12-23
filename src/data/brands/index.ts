/**
 * Clash梯子（clashtizi.mom）第三阶段统一机场品牌数据库（12家）
 *
 * 严格规范：
 * 1. 所有页面（首页、机场推荐专题、排行榜、品牌大全、横向对比、12个品牌详情页）均从本文件统一读取。
 * 2. 展示顺序固定：1 边缘节点（主推）→ 2 极连云（次推）→ 3 光年梯（次推）→ 其余 9 家普通收录。
 *    展示顺序为本站编辑推荐与建档顺序，不代表实测性能排名。
 * 3. 所有 12 家 Logo 均已本地化至 public/images/brands/，保留原始比例与品牌识别。
 * 4. 套餐严格按「月付 → 年付 → 一次性」呈现；参考价格、线路、节点数、优惠码均标注为「参考资料（以官网实时面板核验为准）」，
 *    未实测的测速/AI/流媒体项绝不虚构或夸大宣传。
 */

export type RecommendationLevel = '主推' | '次推' | '普通收录';

export interface PlanItem {
  name: string;
  price: string;
  traffic: string;
  multiplier: string;
  note: string;
}

export interface BrandFaq {
  q: string;
  a: string;
}

export interface AirportBrand {
  brandId: string;
  displayOrder: number;
  name: string;
  englishName: string;
  slug: string;
  logo: string;
  logoAlt: string;
  logoStatus: '正式Logo（已本地化）';
  shortDescription: string;
  fullDescription: string[];
  brandPosition: string;
  recommendationLevel: RecommendationLevel;
  tierLabel: string;
  registrationUrl: string;
  registrationUrls?: string[];
  websiteUrl: string;
  lineType: string;
  nodeRegions: string;
  nodeCount: string;
  protocols: string[];
  trafficMultiplier: string;
  monthlyPlans: PlanItem[];
  quarterlyPlans: PlanItem[];
  semiAnnualPlans: PlanItem[];
  annualPlans: PlanItem[];
  lifetimePlans: PlanItem[];
  referenceCoupon: string;
  deviceLimit: string;
  clientCompatibility: string[];
  clashCompat: string;
  mihomoCompat: string;
  aiCompatibility: string;
  streamingCompatibility: string;
  features: string[];
  limitations: string[];
  suitableFor: string[];
  faq: BrandFaq[];
  relatedSlugs: string[];
  lastVerifiedAt: string;
  dataSource: string;
  verificationStatus: string;
  articleHref?: string;
}

export const AIRPORT_BRANDS: AirportBrand[] = [
  {
    brandId: 'brand-01',
    displayOrder: 1,
    name: '边缘节点',
    englishName: 'EdgeNova',
    slug: 'bianyuanjiedian',
    logo: '/images/brands/bianyuanjiedian.webp',
    logoAlt: '边缘节点 EdgeNova 品牌 Logo',
    logoStatus: '正式Logo（已本地化）',
    brandPosition: '本期第一主推 · 全线 IPLC 专线与 1x 倍率定位，兼顾日常稳定与多设备接入',
    recommendationLevel: '主推',
    tierLabel: '本期第一推荐',
    shortDescription:
      '边缘节点（EdgeNova）是 Clash梯子本期第一主推品牌，参考资料标注其主打全线 IPLC 专线与 1x 流量倍率，不限同时在线设备数，月付参考 ¥22/120GB 起，并提供限时年付（参考 ¥89/年）及不限时流量包（参考 ¥168/200GB）。适合注重晚高峰连接体验与多端 Clash 订阅使用的用户优先了解。',
    fullDescription: [
      '边缘节点（EdgeNova）位于 Clash梯子全站品牌目录首位，是面向日常跨境检索、远程办公文档同步以及多设备订阅用户重点建档的网络加速品牌。根据当前整理的参考资料，其线路定位聚焦全线 IPLC 专线架构，并采用 1x 流量倍率设计，让用户在规划月度流量时更容易直接核算实际可用额度，减少高倍率节点带来的隐性消耗。',
      '在套餐结构上，边缘节点覆盖了月付、年付以及一次性不限时流量三种常见形态：月付入门参考档位为 ¥22/月（120GB/月），限时年付参考为 ¥89/年（注：不同参考渠道曾出现 ¥89 与 ¥98 两种年付标价，实际有效价格与对应流量额度请务必以注册后官方商店页为准），另设不限时流量包参考 ¥168/200GB。多周期组合既方便新手通过月付小额试错，也为低频备用用户保留了按量选择。',
      '在协议与客户端生态方面，参考资料显示其支持 V2Ray、Trojan 与 Shadowsocks 协议，能够顺畅导入 Clash Verge Rev、FlClash、Clash Mi 以及 iOS 端 Shadowrocket 等主流工具，同时不限同时在线设备数，对同时拥有电脑、手机与平板的个人用户较为友好。需要提醒的是，目前本站尚未录入多运营商实测测速日志与 AI/流媒体全节点解锁实测数据，首次体验仍建议优先从月付档位验证本地宽带晚高峰表现。',
    ],
    registrationUrl: 'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9',
    registrationUrls: [
      'https://vip02.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip03.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9',
    ],
    websiteUrl: '通过品牌入口登录后进入控制台查看最新公告、商店与节点状态',
    lineType: '全线 IPLC 专线（参考资料，以官方面板标注为准）',
    nodeRegions: '覆盖常见亚太及欧美常用地区（具体实时地区清单以用户面板为准）',
    nodeCount: '待官网面板实时核实',
    protocols: ['V2Ray', 'Trojan', 'Shadowsocks'],
    trafficMultiplier: '1x 流量倍率（参考资料，具体节点以订阅标注为准）',
    monthlyPlans: [
      { name: '月付入门参考档', price: '¥22/月（参考）', traffic: '120GB/月（参考）', multiplier: '1x', note: '适合首次月付实测本地电信/联通/移动晚高峰表现' },
    ],
    quarterlyPlans: [{ name: '季付档位', price: '待官网面板核实', traffic: '待核实', multiplier: '1x', note: '以品牌入口控制台实时展示为准' }],
    semiAnnualPlans: [{ name: '半年付档位', price: '待官网面板核实', traffic: '待核实', multiplier: '1x', note: '以品牌入口控制台实时展示为准' }],
    annualPlans: [
      { name: '限时年付参考档', price: '¥89/年（参考，另有渠道见 ¥98，待核实）', traffic: '待官网面板核实', multiplier: '1x', note: '不同参考来源价格存在差异，请以结账页实时显示为准' },
    ],
    lifetimePlans: [
      { name: '不限时流量包参考档', price: '¥168（参考）', traffic: '200GB 不限时（参考）', multiplier: '1x', note: '适合低频查资料或作为主力方案的备用流量包' },
    ],
    referenceCoupon: 'xk808（参考优惠码，是否有效及适用范围以结账页实测为准）',
    deviceLimit: '不限同时在线设备数（参考资料，需遵守个人合理使用规范）',
    clientCompatibility: ['Clash Verge Rev', 'FlClash', 'Clash Mi', 'Shadowrocket'],
    clashCompat: '支持标准 Clash 订阅链接导入与规则分流',
    mihomoCompat: '完整兼容 Mihomo 内核客户端（Clash Verge Rev / FlClash / Clash Mi）',
    aiCompatibility: '待实测核验（使用 ChatGPT / Gemini 建议在规则中分流至支持的地区节点）',
    streamingCompatibility: '待实测核验（具体流媒体解锁状态以实时节点测试为准）',
    features: [
      '全线 IPLC 专线定位 + 1x 流量倍率，流量核算直观透明',
      '不限同时在线设备数，多端切换（电脑/手机/平板）更省心',
      '覆盖月付、年付、不限时流量三种周期，兼顾主力与备用场景',
      '支持 V2Ray / Trojan / Shadowsocks，兼容主流 Clash 与 Mihomo 客户端',
    ],
    limitations: [
      '不同参考资料中限时年付存在 ¥89 与 ¥98 差异，购买前须在控制台确认最终价格与流量额度。',
      '参考优惠码 xk808 的有效性与折扣门槛可能随活动调整，请以结账页为准。',
      '当前尚未录入本站多运营商实测速度报告，建议首次优先月付测试。',
    ],
    suitableFor: [
      '希望优先从全站第一推荐入手、配置 Clash / Mihomo 订阅的用户',
      '同时在多台设备（Windows、macOS、iOS、Android）登录使用的个人用户',
      '需要兼顾月付主力与不限时备用流量包灵活组合的用户',
    ],
    faq: [
      { q: '边缘节点的限时年付到底是 ¥89 还是 ¥98？', a: '不同参考资料中分别出现过 ¥89/年 与 ¥98 两种记录，可能对应不同活动周期或流量档位。本站不强行合并为单一价格，请点击「立即注册」进入官方商店页核实当前实时价格与流量。' },
      { q: '边缘节点适合 Clash Verge Rev 新手吗？', a: '适合。其支持 V2Ray、Trojan 与 Shadowsocks 协议，可直接通过 Clash 订阅链接导入 Clash Verge Rev 或 FlClash，搭配规则模式即可日常使用。' },
      { q: '不限设备数是否代表可以多人合租共享？', a: '通常「不限同时在线设备数」面向个人多终端（如电脑、手机、平板同时在线），并不建议公开共享订阅链接，以免触发异常风控或流量被盗刷。' },
    ],
    relatedSlugs: ['jilianyun', 'guangnianti', 'sujie'],
    lastVerifiedAt: '2026-12-08',
    dataSource: '项目品牌资料 + 参考网站交叉核对（待官网实时面板最终核验）',
    verificationStatus: '参考资料已汇总 · 实测与实时价格待核验',
  },
  {
    brandId: 'brand-02',
    displayOrder: 2,
    name: '极连云',
    englishName: 'JiLianYun',
    slug: 'jilianyun',
    logo: '/images/brands/jilianyun.webp',
    logoAlt: '极连云 JiLianYun 品牌 Logo',
    logoStatus: '正式Logo（已本地化）',
    brandPosition: '本期第二推荐 · 全 IPLC 专线与多站 BGP 中转，大流量梯队与 150+ 节点规模参考',
    recommendationLevel: '次推',
    tierLabel: '本期第二推荐',
    shortDescription:
      '极连云（JiLianYun）为 Clash梯子本期第二推荐品牌，参考资料显示其采用全 IPLC 专线结合多站 BGP 中转，节点规模参考 150+、1x 流量倍率。月付参考 ¥18 起（100GB 至 1TB 多档位），另提供年付体验套餐（参考 ¥96）及 600GB 不限时流量包（参考 ¥399）。',
    fullDescription: [
      '极连云（JiLianYun）在 Clash梯子推荐体系中位列第二推荐，定位偏向注重节点规模与流量梯度覆盖的综合型网络服务品牌。参考资料显示其线路架构由全 IPLC 专线与多站 BGP 中转共同支撑，参考节点总数达 150+，并采用 1x 流量倍率计费，有助于减少日常使用中的流量折算困扰。',
      '在套餐设计方面，极连云的层次划分较为宽广：月付参考 ¥18 起，月流量覆盖 100GB 至 1TB 区间，能够适配从轻量检索到重度资料同步的不同用量；年付方向设有年付体验套餐（参考 ¥96，注意该档位为体验型年付，不可与高流量标准年付混淆）；同时还提供 600GB 大容量不限时流量包（参考 ¥399），适合作为长期高额备用池。',
      '协议层面，参考资料标明支持 V2Ray、Trojan 与 Shadowsocks，适配 Clash Verge Rev、FlClash、Clash Mi 以及 iOS Shadowrocket。考虑到多站 BGP 中转与专线在不同地区宽带下的延迟表现各有差异，且部分优惠码（如参考码 JLY888）与活动档位具有时效性，建议在进入品牌控制台核对实时价格后先选择月付起步。',
    ],
    registrationUrl: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
    websiteUrl: '通过品牌入口登录后在控制台查看实时套餐商店与节点列表',
    lineType: '全 IPLC 专线 + 多站 BGP 中转（参考资料）',
    nodeRegions: '多地区节点覆盖（具体国家/地区列表以控制台实时节点为准）',
    nodeCount: '150+ 节点（参考资料，待面板实时核实）',
    protocols: ['V2Ray', 'Trojan', 'Shadowsocks'],
    trafficMultiplier: '1x 流量倍率（参考资料）',
    monthlyPlans: [
      { name: '月付多档位参考', price: '¥18/月起（参考）', traffic: '100GB – 1TB/月（参考）', multiplier: '1x', note: '多梯度流量覆盖，建议首次选择基础月付测试' },
    ],
    quarterlyPlans: [{ name: '季付档位', price: '待官网面板核实', traffic: '待核实', multiplier: '1x', note: '以商店页实时展示为准' }],
    semiAnnualPlans: [{ name: '半年付档位', price: '待官网面板核实', traffic: '待核实', multiplier: '1x', note: '以商店页实时展示为准' }],
    annualPlans: [
      { name: '年付体验套餐（参考）', price: '¥96/年（参考）', traffic: '体验档流量待面板核实', multiplier: '1x', note: '注意区分年付体验档与常规高流量年付套餐' },
    ],
    lifetimePlans: [
      { name: '600GB 不限时流量包（参考）', price: '¥399（参考）', traffic: '600GB 不限时（参考）', multiplier: '1x', note: '大容量按量包，适合长期备用或低频重度下载' },
    ],
    referenceCoupon: 'JLY888（参考优惠码，有效性以结账页核验为准）',
    deviceLimit: '待官网面板核实',
    clientCompatibility: ['Clash Verge Rev', 'FlClash', 'Clash Mi', 'Shadowrocket'],
    clashCompat: '支持标准 Clash 订阅配置导入',
    mihomoCompat: '兼容 Mihomo 内核客户端',
    aiCompatibility: '待实测核验（建议搭配规则分流选择支持 AI 的地区节点）',
    streamingCompatibility: '待实测核验',
    features: [
      '全 IPLC 专线与多站 BGP 中转结合，兼顾入口冗余与跨网适配',
      '参考节点规模 150+ 且采用 1x 流量倍率',
      '月付从 100GB 覆盖至 1TB，同时提供 600GB 不限时大流量包',
      '支持 V2Ray / Trojan / Shadowsocks，兼容常见 Clash 客户端',
    ],
    limitations: [
      '¥96 为年付体验档参考价，与标准年付套餐在月流量上存在区别，选购前务必核清档位。',
      '同时在线设备数与具体各地区节点分布需登录控制台确认。',
    ],
    suitableFor: [
      '需要 100GB–1TB 大流量梯度选择的中重度网络使用者',
      '希望寻找大容量（600GB）不限时流量包作为长期备用的用户',
      '准备将极连云与边缘节点做横向月付对比的理性选型者',
    ],
    faq: [
      { q: '极连云 ¥96 的年付体验套餐和普通月付有什么区别？', a: '年付体验套餐通常单月流量配额相对紧凑、主打低门槛长周期体验，而月付套餐提供从 100GB 到 1TB 的高流量档位。两者定位不同，购买前请在商店页核对每月流量额度。' },
      { q: '极连云支持哪些客户端？', a: '支持 Clash Verge Rev、FlClash、Clash Mi 以及 iOS 端的 Shadowrocket，可通过标准订阅链接直接导入。' },
    ],
    relatedSlugs: ['bianyuanjiedian', 'guangnianti', 'sujie'],
    lastVerifiedAt: '2026-12-08',
    dataSource: '项目品牌资料 + 参考网站交叉核对（待官网实时面板最终核验）',
    verificationStatus: '参考资料已汇总 · 实测与实时价格待核验',
  },
  {
    brandId: 'brand-03',
    displayOrder: 3,
    name: '光年梯',
    englishName: 'Lightyear',
    slug: 'guangnianti',
    logo: '/images/brands/guangnianti.webp',
    logoAlt: '光年梯 Lightyear 品牌 Logo',
    logoStatus: '正式Logo（已本地化）',
    brandPosition: '本期第三推荐 · 全程 IPLC 物理专线，支持 VLESS / Hysteria 2 新一代协议与可选独享专线',
    recommendationLevel: '次推',
    tierLabel: '本期第三推荐',
    shortDescription:
      '光年梯（Lightyear）位列本期第三推荐，参考资料突出全程 IPLC 物理专线与现代协议生态（VLESS、Trojan、Hysteria 2），节点参考 120+、1x 倍率。月付参考 ¥18/110GB 起，提供限时年付（参考 ¥89）并可选独享专线（参考 ¥680/月），非常适合 Mihomo 内核用户关注。',
    fullDescription: [
      '光年梯（Lightyear）是 Clash梯子本期第三推荐品牌，在协议现代化与专线定位上颇具辨识度。参考资料显示其采用全程 IPLC 物理专线架构，参考节点数量 120+，保持 1x 流量倍率，并在常规共享套餐之外保留了面向高端企业或专业团队的可选独享专线方案。',
      '与传统仅停留在早期加密协议的服务不同，光年梯的参考协议栈包含 VLESS、Trojan 以及 Hysteria 2。其中 Hysteria 2 与 VLESS 均需依托较新的 Mihomo 内核客户端（如 Clash Verge Rev、FlClash）才能发挥完整特性，因此光年梯特别适合已经升级到现代 Clash / Mihomo 客户端的用户。',
      '价格体系方面，参考月付入门档为 ¥18/月（110GB/月），另有参考限时年付 ¥89 以及独享专线参考 ¥680/月（具体有效期、独享带宽指标与参考优惠码 GNT80 的适用范围请以官方商店页核实为准）。建议普通个人用户先通过月付入门档实测 VLESS 与 Hysteria 2 在本地运营商下的连通稳定性。',
    ],
    registrationUrl: 'https://gnt001.gntvipaff.cc/#/?code==5bgItxnH',
    websiteUrl: '通过品牌入口登录控制台查看实时协议说明、套餐与独享专线详情',
    lineType: '全程 IPLC 物理专线（可选独享专线，参考资料）',
    nodeRegions: '覆盖常见亚太与欧美节点（以面板实时列表为准）',
    nodeCount: '120+ 节点（参考资料，待面板实时核实）',
    protocols: ['VLESS', 'Trojan', 'Hysteria 2'],
    trafficMultiplier: '1x 流量倍率（参考资料）',
    monthlyPlans: [
      { name: '月付入门参考档', price: '¥18/月（参考）', traffic: '110GB/月（参考）', multiplier: '1x', note: '适合个人日常使用与新协议实测' },
      { name: '独享专线参考档', price: '¥680/月（参考）', traffic: '独享规格待面板核实', multiplier: '1x', note: '面向高稳定性团队/企业级独享需求，具体带宽与 IP 归属待核实' },
    ],
    quarterlyPlans: [{ name: '季付档位', price: '待官网面板核实', traffic: '待核实', multiplier: '1x', note: '以商店页为准' }],
    semiAnnualPlans: [{ name: '半年付档位', price: '待官网面板核实', traffic: '待核实', multiplier: '1x', note: '以商店页为准' }],
    annualPlans: [
      { name: '限时年付参考档', price: '¥89/年（参考）', traffic: '对应流量与有效期待面板核实', multiplier: '1x', note: '活动价存在时效性，请以结账页实时显示为准' },
    ],
    lifetimePlans: [{ name: '一次性流量包', price: '待官网面板核实', traffic: '待核实', multiplier: '1x', note: '是否上架以控制台为准' }],
    referenceCoupon: 'GNT80（参考优惠码，有效性以结账页核验为准）',
    deviceLimit: '待官网面板核实',
    clientCompatibility: ['Clash Verge Rev (Mihomo)', 'FlClash', 'Clash Mi', 'Shadowrocket'],
    clashCompat: '支持 Clash 订阅（需使用内置 Mihomo 内核的新版客户端以支持 VLESS / Hysteria 2）',
    mihomoCompat: '高度适配 Mihomo 内核，可完整解析 VLESS 与 Hysteria 2 节点',
    aiCompatibility: '待实测核验',
    streamingCompatibility: '待实测核验',
    features: [
      '全程 IPLC 物理专线定位，并具备可选独享专线升级空间',
      '支持 VLESS、Trojan、Hysteria 2 现代协议组合，契合 Mihomo 内核生态',
      '参考月付 ¥18/110GB 起、1x 流量倍率，起步成本清晰',
    ],
    limitations: [
      '使用 VLESS / Hysteria 2 节点时，旧版已停更的 Clash 原版内核可能无法解析，务必使用 Clash Verge Rev 或 FlClash 等 Mihomo 客户端。',
      '限时年付 ¥89 与独享专线 ¥680/月 的具体细则与有效期需在官方控制台核实。',
    ],
    suitableFor: [
      '使用 Clash Verge Rev / FlClash 等 Mihomo 内核客户端、偏好 VLESS 与 Hysteria 2 协议的用户',
      '希望从 ¥18 档位体验物理专线架构的个人用户',
      '未来有升级独享专线潜在需求的专业工作室或团队',
    ],
    faq: [
      { q: '为什么导入光年梯订阅时建议确认客户端是 Mihomo 内核？', a: '因为参考资料显示光年梯包含 VLESS 与 Hysteria 2 协议节点，旧版 Clash 内核不支持这两种新协议，升级到 Clash Verge Rev 或 FlClash 可避免导入报错或节点丢失。' },
      { q: '普通个人用户需要买独享专线吗？', a: '一般日常查阅资料、流媒体与办公使用常规月付档位即可；独享专线（参考 ¥680/月）主要面向对独享带宽或固定出口有明确要求的高阶/团队场景。' },
    ],
    relatedSlugs: ['bianyuanjiedian', 'jilianyun', 'kexinyun'],
    lastVerifiedAt: '2026-12-08',
    dataSource: '项目品牌资料 + 参考网站交叉核对（待官网实时面板最终核验）',
    verificationStatus: '参考资料已汇总 · 实测与实时价格待核验',
  },
  {
    brandId: 'brand-04',
    displayOrder: 4,
    name: '速界',
    englishName: 'SpeedWorld',
    slug: 'sujie',
    logo: '/images/brands/sujie.webp',
    logoAlt: '速界 SpeedWorld 品牌 Logo',
    logoStatus: '正式Logo（已本地化）',
    brandPosition: 'IEPL 企业级专线与大流量梯度定位 · 适合高用量月付需求参考',
    recommendationLevel: '普通收录',
    tierLabel: '品牌收录',
    shortDescription:
      '速界（SpeedWorld）主打 IEPL 企业级专线定位，参考节点数量达 160+，支持 V2Ray 与 Trojan 协议。月付参考 ¥25 起，流量覆盖 150GB 至 1200GB/月的大流量梯度，适合对单月流量上限要求较高、需要对比 IEPL 专线方案的用户了解。',
    fullDescription: [
      '速界（SpeedWorld）是本目录中偏向中高流量与企业级专线定位的机场品牌。根据整理到的参考信息，其核心链路采用 IEPL 企业级专线架构，节点规模参考在 160+ 左右，协议支持以 V2Ray 与 Trojan 为主，兼顾主流桌面及移动端代理客户端的通用兼容性。',
      '套餐流量上限是速界较为突出的参考特征：月付起步参考价 ¥25/月，套餐流量跨度覆盖 150GB 至 1200GB/月，对于需要频繁同步大体积开发镜像、云端素材或高频观看高清视频的重度用户而言，提供了更充裕的月度配额空间。',
      '目前不同付款周期（季付/半年付/年付）的具体梯度、流量倍率细则以及参考优惠码 sujie888 是否处于有效活动期，仍需通过品牌入口在官方商店页进一步核实。建议重度流量用户在选购大额档位前，先通过入门月付检验晚高峰吞吐与丢包表现。',
    ],
    registrationUrl: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
    websiteUrl: '通过品牌入口登录控制台查看实时套餐梯度与节点信息',
    lineType: 'IEPL 企业级专线（参考资料）',
    nodeRegions: '多地区覆盖（以面板实时节点为准）',
    nodeCount: '160+ 节点（参考资料，待面板核实）',
    protocols: ['V2Ray', 'Trojan'],
    trafficMultiplier: '待官网面板核实',
    monthlyPlans: [
      { name: '月付多档位参考', price: '¥25/月起（参考）', traffic: '150GB – 1200GB/月（参考）', multiplier: '待核实', note: '适合中高流量月度需求，具体档位以商店页为准' },
    ],
    quarterlyPlans: [{ name: '季付档位', price: '待官网面板核实', traffic: '待核实', multiplier: '待核实', note: '以商店页为准' }],
    semiAnnualPlans: [{ name: '半年付档位', price: '待官网面板核实', traffic: '待核实', multiplier: '待核实', note: '以商店页为准' }],
    annualPlans: [{ name: '年付档位', price: '待官网面板核实', traffic: '待核实', multiplier: '待核实', note: '以商店页为准' }],
    lifetimePlans: [{ name: '一次性流量包', price: '待官网面板核实', traffic: '待核实', multiplier: '待核实', note: '是否提供以面板为准' }],
    referenceCoupon: 'sujie888（参考优惠码，有效性以结账页核验为准）',
    deviceLimit: '待官网面板核实',
    clientCompatibility: ['Clash Verge Rev', 'FlClash', 'Clash Mi', 'Shadowrocket'],
    clashCompat: '支持标准 Clash 订阅导入',
    mihomoCompat: '兼容 Mihomo 内核客户端',
    aiCompatibility: '待实测核验',
    streamingCompatibility: '待实测核验',
    features: ['IEPL 企业级专线参考定位，节点规模参考 160+', '月流量梯度覆盖 150GB 至 1200GB/月，适合重度用量用户', '支持 V2Ray 与 Trojan 通用协议'],
    limitations: ['不同付款周期（季/半年/年）与流量倍率需登录控制台核实。', '参考优惠码 sujie888 的折扣比例与时效以结账页为准。'],
    suitableFor: ['月均流量超过 150GB 的大流量用户', '关注 IEPL 专线与 160+ 节点规模的对比选型者'],
    faq: [{ q: '速界起步月付是多少？', a: '参考资料显示月付 ¥25 起（流量区间参考 150GB–1200GB/月），实时价格与活动档位请以品牌入口商店页为准。' }],
    relatedSlugs: ['bianyuanjiedian', 'jilianyun', 'kuaili'],
    lastVerifiedAt: '2026-12-08',
    dataSource: '项目品牌资料 + 参考网站交叉核对（待官网实时面板最终核验）',
    verificationStatus: '参考资料已汇总 · 实测与实时价格待核验',
  },
  {
    brandId: 'brand-05',
    displayOrder: 5,
    name: '快狸',
    englishName: 'KuaiLi',
    slug: 'kuaili',
    logo: '/images/brands/kuaili.webp',
    logoAlt: '快狸 KuaiLi 品牌 Logo',
    logoStatus: '正式Logo（已本地化）',
    brandPosition: 'BGP 三网优化中转 + 专线备份 · 低门槛月付（参考 ¥15/50GB 起）入门选择',
    recommendationLevel: '普通收录',
    tierLabel: '品牌收录',
    shortDescription:
      '快狸（KuaiLi）以 BGP 三网优化中转搭配专线备份为主要参考特点，节点规模参考 140+。月付入门参考 ¥15/50GB 起，套餐范围覆盖 50GB 至 500GB/月，门槛亲民，适合预算控制严格或以日常轻中度浏览为主的用户参考。',
    fullDescription: [
      '快狸（KuaiLi）面向追求较低入门月费、同时兼顾国内三网访问兼容性的个人用户。参考资料标注其底层线路采用 BGP 三网优化中转并辅以专线备份，在常规中转控制成本的同时引入备用专线冗余，参考节点数量达 140+。',
      '在套餐跨度上，快狸的参考月付起步价为 ¥15/月（50GB/月），整体月流量档位覆盖 50GB 至 500GB/月，既能满足轻度查资料、收发邮件与轻量 AI 对话的省钱需求，也能在用量增加时平滑升级。',
      '目前快狸的具体传输协议清单、各节点流量倍率、设备数限制以及参考优惠码 kl888 的当前有效期仍待在官网控制台进一步核实。建议新手优先选择 ¥15 参考档位做一个月周期的实测，确认本地宽带延迟与客户端兼容性后再考虑续费。',
    ],
    registrationUrl: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
    websiteUrl: '通过品牌入口登录控制台查看实时协议、套餐与公告',
    lineType: 'BGP 三网优化中转 + 专线备份（参考资料）',
    nodeRegions: '常见亚太及欧美节点（以面板实时列表为准）',
    nodeCount: '140+ 节点（参考资料，待面板核实）',
    protocols: ['待官网面板核实（支持 Clash 订阅下发）'],
    trafficMultiplier: '待官网面板核实',
    monthlyPlans: [
      { name: '月付入门参考档', price: '¥15/月起（参考）', traffic: '50GB – 500GB/月（参考）', multiplier: '待核实', note: '低门槛入门参考，适合轻中度月付用户' },
    ],
    quarterlyPlans: [{ name: '季付档位', price: '待官网面板核实', traffic: '待核实', multiplier: '待核实', note: '以控制台为准' }],
    semiAnnualPlans: [{ name: '半年付档位', price: '待官网面板核实', traffic: '待核实', multiplier: '待核实', note: '以控制台为准' }],
    annualPlans: [{ name: '年付档位', price: '待官网面板核实', traffic: '待核实', multiplier: '待核实', note: '以控制台为准' }],
    lifetimePlans: [{ name: '一次性流量包', price: '待官网面板核实', traffic: '待核实', multiplier: '待核实', note: '以控制台为准' }],
    referenceCoupon: 'kl888（参考优惠码，有效性以结账页为准）',
    deviceLimit: '待官网面板核实',
    clientCompatibility: ['Clash Verge Rev', 'FlClash', 'Clash Mi', 'Shadowrocket'],
    clashCompat: '支持标准 Clash 订阅导入（具体协议以实际下发配置为准）',
    mihomoCompat: '兼容 Mihomo 内核客户端',
    aiCompatibility: '待实测核验',
    streamingCompatibility: '待实测核验',
    features: ['BGP 三网优化中转 + 专线备份架构定位', '参考月付 ¥15/50GB 起，入门成本低', '参考节点规模 140+，档位覆盖 50GB–500GB/月'],
    limitations: ['具体协议清单与客户端细则需登录用户面板核实。', '中转与专线备份节点的倍率差异建议在面板确认。'],
    suitableFor: ['预算偏低、月流量在 50GB–150GB 的轻度用户', '希望低成本体验 BGP 三网优化中转的新手'],
    faq: [{ q: '快狸适合作为轻度日常梯子吗？', a: '从参考的 ¥15/50GB 月付起步档来看，比较贴合轻度检索与日常学习场景；建议先月付核实晚高峰表现。' }],
    relatedSlugs: ['bianyuanjiedian', 'kexinyun', 'sujie'],
    lastVerifiedAt: '2026-12-08',
    dataSource: '项目品牌资料 + 参考网站交叉核对（待官网实时面板最终核验）',
    verificationStatus: '参考资料已汇总 · 实测与实时价格待核验',
    articleHref: '/articles/brand-kuaili/',
  },
  {
    brandId: 'brand-06',
    displayOrder: 6,
    name: '可信云',
    englishName: 'Kosing Cloud',
    slug: 'kexinyun',
    logo: '/images/brands/kexinyun.webp',
    logoAlt: '可信云 Kosing Cloud 品牌 Logo',
    logoStatus: '正式Logo（已本地化）',
    brandPosition: 'IEPL 专线 + VLESS / Trojan 现代协议 · 平价月付（参考 ¥15/60GB 起）与年付（参考 ¥96）',
    recommendationLevel: '普通收录',
    tierLabel: '品牌收录',
    shortDescription:
      '可信云（Kosing Cloud）参考资料显示采用 IEPL 专线与 VLESS、Trojan 协议，节点参考 110+。月付参考 ¥15/60GB 起（范围 60GB 至 600GB/月），另设年付参考 ¥96，兼顾现代协议与平价起步门槛，适合 Mihomo 客户端用户对比了解。',
    fullDescription: [
      '可信云（Kosing Cloud）在同价位参考区间中将 IEPL 专线与现代协议组合作为主要特点。参考资料标注其节点数量在 110+ 左右，传输协议采用 VLESS 与 Trojan，既保留了 Trojan 的稳定兼容性，又能通过 VLESS 适配新一代 Mihomo 内核客户端。',
      '套餐设置方面，可信云月付参考 ¥15/月（60GB/月）起，月度流量档位从 60GB 延伸至 600GB/月，并有年付参考 ¥96 档位可选，对轻度日常用户与长期小额使用者都具备一定吸引力。',
      '由于同时在线设备限制、具体隐私日志说明以及参考优惠码 kxy80 的适用条件尚未完成官网实时核验，建议访问品牌入口登录后逐项确认套餐细则与节点地区列表，并优先使用月付体验。',
    ],
    registrationUrl: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
    websiteUrl: '通过品牌入口登录控制台查看实时套餐、协议与服务条款',
    lineType: 'IEPL 专线（参考资料）',
    nodeRegions: '常见亚太与欧美地区（以面板实时列表为准）',
    nodeCount: '110+ 节点（参考资料，待面板核实）',
    protocols: ['VLESS', 'Trojan'],
    trafficMultiplier: '待官网面板核实',
    monthlyPlans: [
      { name: '月付多档位参考', price: '¥15/月起（参考）', traffic: '60GB – 600GB/月（参考）', multiplier: '待核实', note: '入门 60GB/月，档位覆盖至 600GB' },
    ],
    quarterlyPlans: [{ name: '季付档位', price: '待官网面板核实', traffic: '待核实', multiplier: '待核实', note: '以商店页为准' }],
    semiAnnualPlans: [{ name: '半年付档位', price: '待官网面板核实', traffic: '待核实', multiplier: '待核实', note: '以商店页为准' }],
    annualPlans: [{ name: '年付参考档', price: '¥96/年（参考）', traffic: '对应流量待面板核实', multiplier: '待核实', note: '购买前请核对每月重置额度' }],
    lifetimePlans: [{ name: '一次性流量包', price: '待官网面板核实', traffic: '待核实', multiplier: '待核实', note: '以面板为准' }],
    referenceCoupon: 'kxy80（参考优惠码，有效性以结账页为准）',
    deviceLimit: '待官网面板核实',
    clientCompatibility: ['Clash Verge Rev (Mihomo)', 'FlClash', 'Clash Mi', 'Shadowrocket'],
    clashCompat: '支持 Clash 订阅（VLESS 节点需搭配 Mihomo 内核客户端）',
    mihomoCompat: '完整兼容 Mihomo 内核客户端',
    aiCompatibility: '待实测核验',
    streamingCompatibility: '待实测核验',
    features: ['IEPL 专线定位 + 110+ 参考节点', '采用 VLESS 与 Trojan 协议组合，适合新版客户端', '参考月付 ¥15/60GB 起、年付参考 ¥96，门槛友好'],
    limitations: ['使用 VLESS 节点时请确保客户端已采用 Mihomo 内核。', '设备限制与隐私说明需在官网控制台进一步核实。'],
    suitableFor: ['偏好 VLESS / Trojan 协议且预算适中的用户', '关注 ¥15 起步月付或轻度年付方案的个人用户'],
    faq: [{ q: '可信云的 VLESS 协议用什么客户端导入？', a: '推荐使用内置 Mihomo 内核的 Clash Verge Rev（Windows/macOS）或 FlClash，iOS 端可使用 Shadowrocket。' }],
    relatedSlugs: ['guangnianti', 'kuaili', 'yunjiexian'],
    lastVerifiedAt: '2026-12-08',
    dataSource: '项目品牌资料 + 参考网站交叉核对（待官网实时面板最终核验）',
    verificationStatus: '参考资料已汇总 · 实测与实时价格待核验',
  },
  {
    brandId: 'brand-07',
    displayOrder: 7,
    name: '云界线',
    englishName: 'YunJieXian',
    slug: 'yunjiexian',
    logo: '/images/brands/yunjiexian.webp',
    logoAlt: '云界线 YunJieXian 品牌 Logo',
    logoStatus: '正式Logo（已本地化）',
    brandPosition: 'IEPL 基础专线定位 · 通用 Shadowsocks / Trojan 协议与 120+ 参考节点',
    recommendationLevel: '普通收录',
    tierLabel: '品牌收录',
    shortDescription:
      '云界线（YunJieXian）主打 IEPL 基础专线与 120+ 参考节点，支持 Shadowsocks 与 Trojan 协议，兼容几乎全部常见代理客户端。月付原价参考 ¥22（配合参考优惠码 yjx888 折后参考 ¥15.40/月），具体流量额度与折扣时效以官网实时结账页为准。',
    fullDescription: [
      '云界线（YunJieXian）定位于简洁实用的 IEPL 基础专线网络服务，参考节点数量约 120+。其协议选择偏向高通用性的 Shadowsocks 与 Trojan，意味着无论是桌面端 Clash Verge Rev、FlClash，还是较旧版本的路由器插件或移动端工具，通常都能直接识别导入。',
      '价格方面，本站严格区分「月付原价」与「参考折后价」：参考资料标注其月付原价为 ¥22/月，在叠加参考优惠码 yjx888 的情况下参考折后约 ¥15.40/月。由于优惠活动随时可能调整或限首月使用，读者在核算长期预算时应以原价为基准，并以实际结账页显示为准。',
      '目前云界线的具体月流量配额、季付/年付档位及设备数限制尚待官网实时核验，建议点击品牌入口进入控制台查看最新商店明细后再按月试错。',
    ],
    registrationUrl: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
    websiteUrl: '通过品牌入口登录控制台查看实时流量与套餐价格',
    lineType: 'IEPL 基础专线（参考资料）',
    nodeRegions: '常见亚太及欧美地区（以面板实时列表为准）',
    nodeCount: '120+ 节点（参考资料，待面板核实）',
    protocols: ['Shadowsocks', 'Trojan'],
    trafficMultiplier: '待官网面板核实',
    monthlyPlans: [
      { name: '月付参考档', price: '原价参考 ¥22/月（参考折后 ¥15.40/月）', traffic: '待官网面板核实', multiplier: '待核实', note: '折后价依赖参考优惠码 yjx888，有效期与续费价格以结账页为准' },
    ],
    quarterlyPlans: [{ name: '季付档位', price: '待官网面板核实', traffic: '待核实', multiplier: '待核实', note: '以商店页为准' }],
    semiAnnualPlans: [{ name: '半年付档位', price: '待官网面板核实', traffic: '待核实', multiplier: '待核实', note: '以商店页为准' }],
    annualPlans: [{ name: '年付档位', price: '待官网面板核实', traffic: '待核实', multiplier: '待核实', note: '以商店页为准' }],
    lifetimePlans: [{ name: '一次性流量包', price: '待官网面板核实', traffic: '待核实', multiplier: '待核实', note: '以商店页为准' }],
    referenceCoupon: 'yjx888（参考优惠码，折后参考 ¥15.40/月，以结账页实测为准）',
    deviceLimit: '待官网面板核实',
    clientCompatibility: ['Clash Verge Rev', 'FlClash', 'Clash Mi', 'Shadowrocket'],
    clashCompat: '原生兼容标准 Clash 订阅格式',
    mihomoCompat: '完整兼容 Mihomo 内核客户端',
    aiCompatibility: '待实测核验',
    streamingCompatibility: '待实测核验',
    features: ['IEPL 基础专线定位，参考节点 120+', 'Shadowsocks + Trojan 经典协议，全平台客户端兼容性高', '清晰区分原价参考（¥22）与折后参考（¥15.40），便于核算真实预算'],
    limitations: ['具体套餐月流量与折扣有效期需登录官网控制台核实。', '请勿将首月折后价误认为永久续费原价。'],
    suitableFor: ['需要高客户端兼容度（含软路由/旧设备）的用户', '希望对比 IEPL 基础专线月付性价比的读者'],
    faq: [{ q: '云界线折后 ¥15.40/月 是原价吗？', a: '不是。参考资料显示其月付原价为 ¥22/月，¥15.40 为叠加参考优惠码 yjx888 后的折后参考价，实际是否有效及续费价格请以官方结账页为准。' }],
    relatedSlugs: ['kexinyun', 'dalaoyun', 'huanqiuti'],
    lastVerifiedAt: '2026-12-08',
    dataSource: '项目品牌资料 + 参考网站交叉核对（待官网实时面板最终核验）',
    verificationStatus: '参考资料已汇总 · 实测与实时价格待核验',
  },
  {
    brandId: 'brand-08',
    displayOrder: 8,
    name: '大佬云',
    englishName: 'DaLaoYun',
    slug: 'dalaoyun',
    logo: '/images/brands/dalaoyun.webp',
    logoAlt: '大佬云 DaLaoYun 品牌 Logo',
    logoStatus: '正式Logo（已本地化）',
    brandPosition: '多线 IEPL 专线 + 多地 BGP 节点 · 180+ 大规模节点参考',
    recommendationLevel: '普通收录',
    tierLabel: '品牌收录',
    shortDescription:
      '大佬云（DaLaoYun）在参考资料中具备 180+ 较大节点规模，结合多线 IEPL 专线与多地 BGP 节点，采用 Shadowsocks 与 Trojan 协议。月付原价参考 ¥23（参考优惠码 dly88 折后参考 ¥16.10/月），适合看重多节点冗余与多地入口的用户对比了解。',
    fullDescription: [
      '大佬云（DaLaoYun）是本次收录的 12 家品牌中参考节点数量较多的一家（参考规模 180+），线路架构结合多线 IEPL 专线与多地 BGP 节点，旨在通过多入口分流缓解单一入口在晚高峰期的拥堵压力。',
      '协议方面，大佬云采用兼容性广泛的 Shadowsocks 与 Trojan 组合，适合各类主流 Clash / Mihomo 客户端直接导入。价格结构上，参考月付原价为 ¥23/月，叠加参考优惠码 dly88 后参考折后约 ¥16.10/月（具体折扣是否限首购及各档位流量额度需在官方商店页核实）。',
      '关于多终端同时在线设备数、具体节点地区分布以及晚高峰实际吞吐，目前均处于待核实状态；建议有兴趣的读者通过品牌入口查看最新商店方案，并可同步查阅本站配套品牌档案文章。',
    ],
    registrationUrl: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
    websiteUrl: '通过品牌入口登录控制台查看实时节点、套餐与设备说明',
    lineType: '多线 IEPL 专线 + 多地 BGP 节点（参考资料）',
    nodeRegions: '多地区节点覆盖（以控制台实时节点列表为准）',
    nodeCount: '180+ 节点（参考资料，待面板核实）',
    protocols: ['Shadowsocks', 'Trojan'],
    trafficMultiplier: '待官网面板核实',
    monthlyPlans: [
      { name: '月付参考档', price: '原价参考 ¥23/月（参考折后 ¥16.10/月）', traffic: '待官网面板核实', multiplier: '待核实', note: '折后价依赖参考优惠码 dly88，有效性以结账页为准' },
    ],
    quarterlyPlans: [{ name: '季付档位', price: '待官网面板核实', traffic: '待核实', multiplier: '待核实', note: '以商店页为准' }],
    semiAnnualPlans: [{ name: '半年付档位', price: '待官网面板核实', traffic: '待核实', multiplier: '待核实', note: '以商店页为准' }],
    annualPlans: [{ name: '年付档位', price: '待官网面板核实', traffic: '待核实', multiplier: '待核实', note: '以商店页为准' }],
    lifetimePlans: [{ name: '一次性流量包', price: '待官网面板核实', traffic: '待核实', multiplier: '待核实', note: '以商店页为准' }],
    referenceCoupon: 'dly88（参考优惠码，折后参考 ¥16.10/月，以结账页核验为准）',
    deviceLimit: '多终端同时使用规则待官网面板进一步核实',
    clientCompatibility: ['Clash Verge Rev', 'FlClash', 'Clash Mi', 'Shadowrocket'],
    clashCompat: '支持标准 Clash 订阅导入',
    mihomoCompat: '完整兼容 Mihomo 内核客户端',
    aiCompatibility: '待实测核验',
    streamingCompatibility: '待实测核验',
    features: ['参考节点规模达 180+，可选节点丰富', '多线 IEPL 专线与多地 BGP 节点结合', '支持 Shadowsocks 与 Trojan，客户端通用性强'],
    limitations: ['多终端同时在线数量限制需在控制台核实。', '各套餐具体流量配额与优惠码时效以官网结账页为准。'],
    suitableFor: ['偏好节点数量多、可切换余地大的用户', '希望对比多线 IEPL 与 BGP 组合架构的读者'],
    faq: [{ q: '大佬云的 180+ 节点是否全为 1x 倍率？', a: '各节点的流量倍率尚未完成官方核实，建议导入订阅后直接在客户端节点名称旁核对倍率标识（如 1x / 2x）。' }],
    relatedSlugs: ['bianyuanjiedian', 'yunjiexian', 'huanqiuti'],
    lastVerifiedAt: '2026-12-08',
    dataSource: '项目品牌资料 + 参考网站交叉核对（待官网实时面板最终核验）',
    verificationStatus: '参考资料已汇总 · 实测与实时价格待核验',
    articleHref: '/articles/brand-dalaoyun/',
  },
  {
    brandId: 'brand-09',
    displayOrder: 9,
    name: '环球梯',
    englishName: 'HuanQiuTi',
    slug: 'huanqiuti',
    logo: '/images/brands/huanqiuti.webp',
    logoAlt: '环球梯 HuanQiuTi 品牌 Logo',
    logoStatus: '正式Logo（已本地化）',
    brandPosition: 'BGP 中转 + IEPL 专线混合架构 · 100+ 参考节点与通用协议支持',
    recommendationLevel: '普通收录',
    tierLabel: '品牌收录',
    shortDescription:
      '环球梯（HuanQiuTi）参考资料显示采用 BGP 中转结合 IEPL 专线，节点数量参考 100+，协议支持 Shadowsocks 与 Trojan。月付原价参考 ¥22（叠加参考优惠码 HQ66 折后参考 ¥15.40/月），适合日常跨地区检索与常规 Clash 分流用户参考。',
    fullDescription: [
      '环球梯（HuanQiuTi）是一款面向常规跨境网页检索与多地区节点切换需求收录的网络服务品牌。参考资料显示其采用 BGP 中转与 IEPL 专线混合架构，参考节点数量 100+，能够在常见亚太及欧美方向提供基础冗余选择。',
      '客户端生态方面，环球梯采用 Shadowsocks 与 Trojan 协议，对 Clash Verge Rev、FlClash、Clash Mi 以及 iOS 端 Shadowrocket 均具备良好适配基础。价格参考方面，月付原价参考 ¥22/月，使用参考优惠码 HQ66 时折后参考 ¥15.40/月。',
      '需注意，目前套餐流量具体数值、各地区节点在线率与 AI/流媒体实际解锁情况尚未经过本站实测，建议登录品牌入口控制台查阅最新商店条款后按月小额体验。',
    ],
    registrationUrl: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
    websiteUrl: '通过品牌入口登录控制台查看实时套餐与节点列表',
    lineType: 'BGP 中转 + IEPL 专线（参考资料）',
    nodeRegions: '常见跨地区节点（以控制台实时列表为准）',
    nodeCount: '100+ 节点（参考资料，待面板核实）',
    protocols: ['Shadowsocks', 'Trojan'],
    trafficMultiplier: '待官网面板核实',
    monthlyPlans: [
      { name: '月付参考档', price: '原价参考 ¥22/月（参考折后 ¥15.40/月）', traffic: '待官网面板核实', multiplier: '待核实', note: '折后价依赖参考优惠码 HQ66，有效期以结账页为准' },
    ],
    quarterlyPlans: [{ name: '季付档位', price: '待官网面板核实', traffic: '待核实', multiplier: '待核实', note: '以商店页为准' }],
    semiAnnualPlans: [{ name: '半年付档位', price: '待官网面板核实', traffic: '待核实', multiplier: '待核实', note: '以商店页为准' }],
    annualPlans: [{ name: '年付档位', price: '待官网面板核实', traffic: '待核实', multiplier: '待核实', note: '以商店页为准' }],
    lifetimePlans: [{ name: '一次性流量包', price: '待官网面板核实', traffic: '待核实', multiplier: '待核实', note: '以商店页为准' }],
    referenceCoupon: 'HQ66（参考优惠码，折后参考 ¥15.40/月，以结账页核验为准）',
    deviceLimit: '待官网面板核实',
    clientCompatibility: ['Clash Verge Rev', 'FlClash', 'Clash Mi', 'Shadowrocket'],
    clashCompat: '支持标准 Clash 订阅导入',
    mihomoCompat: '兼容 Mihomo 内核客户端',
    aiCompatibility: '待实测核验',
    streamingCompatibility: '待实测核验',
    features: ['BGP 中转与 IEPL 专线混合参考架构', '参考节点规模 100+，支持 Shadowsocks / Trojan', '区分原价参考（¥22）与参考优惠码折后价（¥15.40）'],
    limitations: ['月流量额度、设备限制与 AI 地区支持需在官网面板核实。'],
    suitableFor: ['常规网页检索与多品牌对比参考用户', '习惯使用 Shadowsocks / Trojan 通用协议的 Clash 用户'],
    faq: [{ q: '环球梯如何导入到 Clash？', a: '通过品牌入口注册并获取订阅链接后，按本站《Clash Verge Rev 订阅导入教程》粘贴 URL 即可拉取节点列表。' }],
    relatedSlugs: ['dalaoyun', 'shandianshu', 'yunjiexian'],
    lastVerifiedAt: '2026-12-08',
    dataSource: '项目品牌资料 + 参考网站交叉核对（待官网实时面板最终核验）',
    verificationStatus: '参考资料已汇总 · 实测与实时价格待核验',
  },
  {
    brandId: 'brand-10',
    displayOrder: 10,
    name: '闪电鼠',
    englishName: 'ShanDianShu',
    slug: 'shandianshu',
    logo: '/images/brands/shandianshu.webp',
    logoAlt: '闪电鼠 ShanDianShu 品牌 Logo',
    logoStatus: '正式Logo（已本地化）',
    brandPosition: 'IEPL 双入口专线定位 · 110+ 参考节点与轻量日常连接',
    recommendationLevel: '普通收录',
    tierLabel: '品牌收录',
    shortDescription:
      '闪电鼠（ShanDianShu）主打 IEPL 双入口专线参考架构，节点数量参考 110+，支持 Shadowsocks 与 Trojan 协议。月付原价参考 ¥22（参考优惠码 sd88 折后参考 ¥15.40/月），适合注重双入口线路冗余与标准 Clash 客户端体验的用户了解。',
    fullDescription: [
      '闪电鼠（ShanDianShu）在参考资料中以「IEPL 双入口专线」为核心线路标识，双入口设计通常用于在单个国内接入点维护或波动时提升切换余地。其参考节点规模约 110+，覆盖常规跨境访问需求。',
      '协议层面支持 Shadowsocks 与 Trojan，便于在 Windows、macOS、iOS 与 Android 各平台主流客户端中快速导入订阅。费用方面，月付原价参考 ¥22/月，叠加参考优惠码 sd88 折后参考 ¥15.40/月。',
      '鉴于具体月流量档位、同时在线设备数与优惠码有效期均可能随官方运营调整，建议前往品牌入口查看控制台实时信息，并优先通过月付档位实测本地运营商的晚高峰连接质量。',
    ],
    registrationUrl: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
    websiteUrl: '通过品牌入口登录控制台查看实时套餐与双入口节点列表',
    lineType: 'IEPL 双入口专线（参考资料）',
    nodeRegions: '常见亚太与欧美节点（以面板实时列表为准）',
    nodeCount: '110+ 节点（参考资料，待面板核实）',
    protocols: ['Shadowsocks', 'Trojan'],
    trafficMultiplier: '待官网面板核实',
    monthlyPlans: [
      { name: '月付参考档', price: '原价参考 ¥22/月（参考折后 ¥15.40/月）', traffic: '待官网面板核实', multiplier: '待核实', note: '折后价依赖参考优惠码 sd88，以结账页实时显示为准' },
    ],
    quarterlyPlans: [{ name: '季付档位', price: '待官网面板核实', traffic: '待核实', multiplier: '待核实', note: '以商店页为准' }],
    semiAnnualPlans: [{ name: '半年付档位', price: '待官网面板核实', traffic: '待核实', multiplier: '待核实', note: '以商店页为准' }],
    annualPlans: [{ name: '年付档位', price: '待官网面板核实', traffic: '待核实', multiplier: '待核实', note: '以商店页为准' }],
    lifetimePlans: [{ name: '一次性流量包', price: '待官网面板核实', traffic: '待核实', multiplier: '待核实', note: '以商店页为准' }],
    referenceCoupon: 'sd88（参考优惠码，折后参考 ¥15.40/月，以结账页核验为准）',
    deviceLimit: '待官网面板核实',
    clientCompatibility: ['Clash Verge Rev', 'FlClash', 'Clash Mi', 'Shadowrocket'],
    clashCompat: '支持标准 Clash 订阅导入',
    mihomoCompat: '兼容 Mihomo 内核客户端',
    aiCompatibility: '待实测核验',
    streamingCompatibility: '待实测核验',
    features: ['IEPL 双入口专线参考架构，提升入口切换弹性', '参考节点 110+，支持 Shadowsocks 与 Trojan 协议', '透明标注原价参考与优惠码折后参考价'],
    limitations: ['实际月流量与各节点倍率需登录品牌控制台确认。'],
    suitableFor: ['关注双入口线路结构的日常用户', '需要备用 Clash 订阅方案的个人使用者'],
    faq: [{ q: '闪电鼠双入口有什么好处？', a: '双入口结构在某一入口出现运营商波动或临时维护时，用户可手动切换到另一入口节点以维持连通性，实际体验以本地宽带实测为准。' }],
    relatedSlugs: ['huanqiuti', 'liulianyun', 'bianyuanjiedian'],
    lastVerifiedAt: '2026-12-08',
    dataSource: '项目品牌资料 + 参考网站交叉核对（待官网实时面板最终核验）',
    verificationStatus: '参考资料已汇总 · 实测与实时价格待核验',
  },
  {
    brandId: 'brand-11',
    displayOrder: 11,
    name: '榴莲云',
    englishName: 'LiuLianYun',
    slug: 'liulianyun',
    logo: '/images/brands/liulianyun.webp',
    logoAlt: '榴莲云 LiuLianYun 品牌 Logo',
    logoStatus: '正式Logo（已本地化）',
    brandPosition: 'IPLC / IEPL 组合专线定位 · 120+ 参考节点与双协议兼容',
    recommendationLevel: '普通收录',
    tierLabel: '品牌收录',
    shortDescription:
      '榴莲云（LiuLianYun）参考资料标注其采用 IPLC / IEPL 组合专线，节点规模参考 120+，支持 Shadowsocks 与 Trojan 协议。月付原价参考 ¥24（参考优惠码 ll88 折后参考 ¥16.80/月），适合希望对比 IPLC 与 IEPL 混合专线体验的用户关注。',
    fullDescription: [
      '榴莲云（LiuLianYun）将 IPLC 与 IEPL 组合专线作为主要线路参考特征，参考节点数量约 120+，兼顾两条跨境专线体系的覆盖能力。在代理协议方面采用 Shadowsocks 与 Trojan，便于在主流桌面及移动端客户端快速配置。',
      '费用参考方面，榴莲云月付原价参考 ¥24/月，搭配参考优惠码 ll88 时折后参考约 ¥16.80/月。具体套餐对应的每月流量、不同周期价格以及流量倍率规则，仍需以登录品牌控制台后的实时商店页为准。',
      '提醒读者注意核对访问地址与商店说明，首次尝试建议选择月付小额周期完成晚高峰连通与延迟检验。',
    ],
    registrationUrl: 'http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
    websiteUrl: '通过品牌入口登录控制台查看实时套餐与节点状态',
    lineType: 'IPLC / IEPL 组合专线（参考资料）',
    nodeRegions: '常见亚太及欧美地区（以面板实时列表为准）',
    nodeCount: '120+ 节点（参考资料，待面板核实）',
    protocols: ['Shadowsocks', 'Trojan'],
    trafficMultiplier: '待官网面板核实',
    monthlyPlans: [
      { name: '月付参考档', price: '原价参考 ¥24/月（参考折后 ¥16.80/月）', traffic: '待官网面板核实', multiplier: '待核实', note: '折后价依赖参考优惠码 ll88，以结账页实时显示为准' },
    ],
    quarterlyPlans: [{ name: '季付档位', price: '待官网面板核实', traffic: '待核实', multiplier: '待核实', note: '以商店页为准' }],
    semiAnnualPlans: [{ name: '半年付档位', price: '待官网面板核实', traffic: '待核实', multiplier: '待核实', note: '以商店页为准' }],
    annualPlans: [{ name: '年付档位', price: '待官网面板核实', traffic: '待核实', multiplier: '待核实', note: '以商店页为准' }],
    lifetimePlans: [{ name: '一次性流量包', price: '待官网面板核实', traffic: '待核实', multiplier: '待核实', note: '以商店页为准' }],
    referenceCoupon: 'll88（参考优惠码，折后参考 ¥16.80/月，以结账页核验为准）',
    deviceLimit: '待官网面板核实',
    clientCompatibility: ['Clash Verge Rev', 'FlClash', 'Clash Mi', 'Shadowrocket'],
    clashCompat: '支持标准 Clash 订阅导入',
    mihomoCompat: '兼容 Mihomo 内核客户端',
    aiCompatibility: '待实测核验',
    streamingCompatibility: '待实测核验',
    features: ['IPLC / IEPL 组合专线参考定位', '参考节点规模 120+，协议通用性高', '明确区分原价参考（¥24）与折后参考（¥16.80）'],
    limitations: ['注册链接为 http 协议入口，请核对页面域名后再进行操作。', '实际流量配额与流媒体/AI 支持情况待实测核验。'],
    suitableFor: ['希望同时体验 IPLC 与 IEPL 组合专线的用户', '多品牌横向对比选型者'],
    faq: [{ q: '榴莲云的月付价格是多少？', a: '参考资料中月付原价为 ¥24/月，参考优惠码 ll88 折后参考 ¥16.80/月，实时价格请以控制台商店页为准。' }],
    relatedSlugs: ['shandianshu', 'shenxingjiasu', 'bianyuanjiedian'],
    lastVerifiedAt: '2026-12-08',
    dataSource: '项目品牌资料 + 参考网站交叉核对（待官网实时面板最终核验）',
    verificationStatus: '参考资料已汇总 · 实测与实时价格待核验',
  },
  {
    brandId: 'brand-12',
    displayOrder: 12,
    name: '神行加速',
    englishName: 'ShenXing',
    slug: 'shenxingjiasu',
    logo: '/images/brands/shenxing.webp',
    logoAlt: '神行加速 ShenXing 品牌 Logo',
    logoStatus: '正式Logo（已本地化）',
    brandPosition: 'IEPL 线路 + 智能选路参考定位 · 100+ 节点与通用协议支持',
    recommendationLevel: '普通收录',
    tierLabel: '品牌收录',
    shortDescription:
      '神行加速（ShenXing）主打 IEPL 线路与智能选路参考特点，节点数量参考 100+，支持 Shadowsocks 与 Trojan 协议。月付原价参考 ¥23（参考优惠码 sx0077 折后参考 ¥16.10/月），适合注重日常省心选路与标准 Clash 订阅配置的用户了解。',
    fullDescription: [
      '神行加速（ShenXing）是本目录收录的第 12 家网络服务品牌，参考资料标注其采用 IEPL 线路架构并结合智能选路机制，旨在降低普通用户频繁手动切换节点的负担。参考节点总数约 100+，协议支持 Shadowsocks 与 Trojan。',
      '在费用参考上，神行加速月付原价参考 ¥23/月，搭配参考优惠码 sx0077 时折后参考 ¥16.10/月。客户端方面支持 Clash Verge Rev、FlClash、Clash Mi 以及 iOS Shadowrocket 等主流工具的标准订阅导入。',
      '目前神行加速的具体月流量配额、季付/年付档位、设备同时在线限制与晚高峰实测表现仍待进一步核实，建议先通过品牌入口查看官方商店页详情，并从月付档位开始验证。',
    ],
    registrationUrl: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
    websiteUrl: '通过品牌入口登录控制台查看实时套餐、线路与公告',
    lineType: 'IEPL 线路 + 智能选路（参考资料）',
    nodeRegions: '常见亚太及欧美地区（以面板实时列表为准）',
    nodeCount: '100+ 节点（参考资料，待面板核实）',
    protocols: ['Shadowsocks', 'Trojan'],
    trafficMultiplier: '待官网面板核实',
    monthlyPlans: [
      { name: '月付参考档', price: '原价参考 ¥23/月（参考折后 ¥16.10/月）', traffic: '待官网面板核实', multiplier: '待核实', note: '折后价依赖参考优惠码 sx0077，有效期以结账页为准' },
    ],
    quarterlyPlans: [{ name: '季付档位', price: '待官网面板核实', traffic: '待核实', multiplier: '待核实', note: '以商店页为准' }],
    semiAnnualPlans: [{ name: '半年付档位', price: '待官网面板核实', traffic: '待核实', multiplier: '待核实', note: '以商店页为准' }],
    annualPlans: [{ name: '年付档位', price: '待官网面板核实', traffic: '待核实', multiplier: '待核实', note: '以商店页为准' }],
    lifetimePlans: [{ name: '一次性流量包', price: '待官网面板核实', traffic: '待核实', multiplier: '待核实', note: '以商店页为准' }],
    referenceCoupon: 'sx0077（参考优惠码，折后参考 ¥16.10/月，以结账页核验为准）',
    deviceLimit: '待官网面板核实',
    clientCompatibility: ['Clash Verge Rev', 'FlClash', 'Clash Mi', 'Shadowrocket'],
    clashCompat: '支持标准 Clash 订阅导入',
    mihomoCompat: '兼容 Mihomo 内核客户端',
    aiCompatibility: '待实测核验',
    streamingCompatibility: '待实测核验',
    features: ['IEPL 线路结合智能选路参考特点', '参考节点 100+，支持 Shadowsocks 与 Trojan', '兼容全平台主流 Clash / Mihomo 客户端'],
    limitations: ['具体月流量与智能选路实际表现需以实测和控制台说明为准。'],
    suitableFor: ['希望减少手动切节点频率的日常用户', '多品牌综合比对参考用户'],
    faq: [{ q: '神行加速的参考优惠码一定有效吗？', a: '优惠码（如参考码 sx0077）具有活动周期限制，具体是否可用与最终折扣请以品牌入口结账页实际计算为准。' }],
    relatedSlugs: ['liulianyun', 'bianyuanjiedian', 'jilianyun'],
    lastVerifiedAt: '2026-12-08',
    dataSource: '项目品牌资料 + 参考网站交叉核对（待官网实时面板最终核验）',
    verificationStatus: '参考资料已汇总 · 实测与实时价格待核验',
  },
];

export const FEATURED_PRIMARY = AIRPORT_BRANDS[0];
export const FEATURED_SECONDARY = AIRPORT_BRANDS.slice(1, 3);
export const STANDARD_BRANDS = AIRPORT_BRANDS.slice(3);

export function getBrandBySlug(slug: string): AirportBrand | undefined {
  return AIRPORT_BRANDS.find((b) => b.slug === slug);
}

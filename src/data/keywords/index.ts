/**
 * Clash梯子（clashtizi.mom）最终阶段 SEO 关键词台账（210+ 有效关键词）
 * 说明：搜索量、竞争度与当前排名未接入第三方工具实测，统一标注「待核实」，绝不虚构。
 */

export interface KeywordEntry {
  keyword: string;
  category:
    | '一级核心词'
    | '二级核心词'
    | '梯子推荐长尾'
    | '机场推荐长尾'
    | 'Clash机场长尾'
    | '客户端教程'
    | '网络与线路知识'
    | '故障排查'
    | '品牌实体词';
  intent: '商业调研' | '对比决策' | '信息学习' | '教程操作' | '故障解决' | '品牌查询';
  userNeed: string;
  topic: string;
  targetPage: string;
  url: string;
  pageType: '首页' | '专题页' | '支柱文章' | '对比文章' | '教程文章' | '知识百科' | '故障文章' | '品牌详情页' | 'FAQ页';
  primaryKeyword: string;
  secondaryKeywords: string[];
  internalLinkEntry: string;
  status: '已上线' | '专题页已建';
  priority: 'P0' | 'P1' | 'P2';
  searchVolume: string;
}

type RawKw = [
  string, // keyword
  KeywordEntry['category'],
  KeywordEntry['intent'],
  string, // userNeed
  string, // topic
  string, // targetPage
  string, // url
  KeywordEntry['pageType'],
  string, // primaryKeyword
  string[], // secondaryKeywords
  string, // internalLinkEntry
  KeywordEntry['priority']
];

const RAW_KEYWORDS: RawKw[] = [
  // 一级核心词 & 年度核心词 (4)
  ['梯子推荐', '一级核心词', '商业调研', '寻找2026可靠梯子与选型方法', '梯子推荐', '首页 / 梯子推荐专栏', '/', '首页', '梯子推荐', ['2026梯子推荐', '好用的梯子推荐'], '首页Hero与主导航', 'P0'],
  ['2026梯子推荐', '一级核心词', '商业调研', '获取2026年度梯子推荐与对比', '2026年度专题', '2026梯子推荐专题', '/2026/', '专题页', '2026梯子推荐', ['2026年梯子推荐', '2026年12月梯子推荐'], '首页Hero首屏CTA', 'P0'],
  ['2026年梯子推荐', '一级核心词', '商业调研', '年度梯子推荐清单与选购指导', '2026年度专题', '2026梯子推荐支柱文', '/articles/2026-ladder-recommendation-guide/', '支柱文章', '2026梯子推荐', ['梯子怎么选', '梯子选择指南'], '2026专题页', 'P0'],
  ['2026年12月梯子推荐', '一级核心词', '商业调研', '最新月份梯子推荐与品牌整理', '2026年度专题', '2026梯子推荐专题', '/2026/', '专题页', '2026梯子推荐', ['2026稳定梯子', '机场推荐'], '左侧热门专题栏', 'P0'],

  // 二级核心词 (12)
  ['机场推荐', '二级核心词', '商业调研', '对比12家机场品牌与套餐', '机场推荐', '2026机场推荐专题', '/airport-recommendation/', '专题页', '机场推荐', ['2026机场推荐', '机场哪个好'], '顶部导航-机场推荐', 'P0'],
  ['2026机场推荐', '二级核心词', '商业调研', '2026机场选购标准与品牌对照', '机场推荐', '2026机场推荐指南支柱文', '/articles/2026-airport-recommendation-guide/', '支柱文章', '2026机场推荐', ['机场怎么选择', '机场评测'], '机场推荐专题页', 'P0'],
  ['Clash机场', '二级核心词', '商业调研', '筛选支持Clash订阅的机场', 'Clash机场', '2026 Clash机场专题', '/clash-airport/', '专题页', 'Clash机场', ['Clash机场推荐', 'Clash订阅机场'], '顶部导航-Clash机场', 'P0'],
  ['Clash机场推荐', '二级核心词', '商业调研', '选择原生适配Clash/Mihomo的机场', 'Clash机场', '2026 Clash机场推荐支柱文', '/articles/2026-clash-airport-recommendation/', '支柱文章', 'Clash机场推荐', ['Clash机场哪个好', 'Mihomo机场推荐'], 'Clash机场专题页', 'P0'],
  ['机场排行榜', '二级核心词', '对比决策', '查看12家机场结构化资料汇总', '机场排行榜', '2026机场排行榜', '/airport-ranking/', '专题页', '机场排行榜', ['机场推荐排行榜', '梯子排行榜'], '机场推荐下拉菜单', 'P0'],
  ['梯子排行榜', '二级核心词', '对比决策', '横向对比梯子与机场服务特点', '机场排行榜', '2026机场排行榜', '/airport-ranking/', '专题页', '梯子排行榜', ['梯子推荐排行榜', '机场评测'], '梯子推荐下拉菜单', 'P0'],
  ['稳定梯子推荐', '二级核心词', '商业调研', '关注晚高峰稳定与低丢包方案', '稳定梯子', '稳定梯子推荐专题', '/stable-airport/', '专题页', '稳定梯子推荐', ['2026稳定梯子', '稳定机场推荐'], '梯子推荐下拉菜单', 'P0'],
  ['高速梯子推荐', '二级核心词', '商业调研', '追求大带宽与4K流媒体体验', '梯子推荐', '2026高速梯子推荐', '/articles/2026-fast-ladder-recommendation/', '对比文章', '高速梯子推荐', ['高速机场推荐', '低延迟梯子'], '梯子推荐下拉菜单', 'P0'],
  ['机场品牌大全', '二级核心词', '对比决策', '一站查看全部12家机场品牌', '品牌大全', '12家机场品牌大全', '/brands/', '专题页', '机场品牌大全', ['机场价格比较', '机场对比'], '首页与右侧速查卡', 'P0'],
  ['Clash客户端', '二级核心词', '教程操作', '选择并安装各平台Clash客户端', '客户端教程', 'Clash客户端使用指南', '/clients/', '专题页', 'Clash客户端', ['Clash Verge Rev', 'FlClash'], '顶部导航-客户端', 'P0'],
  ['网络指南', '二级核心词', '信息学习', '系统学习专线、协议与DNS知识', '网络指南', '网络技术指南专栏', '/network/', '专题页', '网络指南', ['网络知识百科', 'IPLC与IEPL'], '顶部导航-网络指南', 'P1'],
  ['故障课堂', '二级核心词', '故障解决', '排查Clash超时、订阅与AI异常', '故障课堂', 'Clash常见故障解决指南', '/fix/', '专题页', '故障课堂', ['Clash节点超时怎么办', '订阅失败'], '顶部导航-故障课堂', 'P1'],

  // 梯子推荐长尾 (28)
  ['梯子推荐排行榜', '梯子推荐长尾', '对比决策', '按维度比较梯子服务特点', '梯子推荐', '2026梯子推荐专题', '/2026/', '专题页', '2026梯子推荐', ['梯子排行榜'], '2026专题页', 'P1'],
  ['好用的梯子推荐', '梯子推荐长尾', '商业调研', '筛选日常省心好用的梯子', '梯子推荐', '2026梯子推荐支柱文', '/articles/2026-ladder-recommendation-guide/', '支柱文章', '2026梯子推荐', ['稳定梯子推荐'], '首页与梯子专栏', 'P1'],
  ['便宜梯子推荐', '梯子推荐长尾', '商业调研', '在低预算内避免超售与高倍率', '便宜机场', '便宜梯子推荐文章', '/articles/cheap-ladder-recommendation/', '对比文章', '便宜梯子推荐', ['便宜机场推荐'], '便宜机场专题页', 'P1'],
  ['梯子哪个好', '梯子推荐长尾', '对比决策', '了解不同类型梯子的优缺点', '梯子推荐', '2026梯子推荐支柱文', '/articles/2026-ladder-recommendation-guide/', '支柱文章', '2026梯子推荐', ['梯子怎么选'], '梯子专栏', 'P1'],
  ['梯子怎么选', '梯子推荐长尾', '信息学习', '建立系统化的梯子选购标准', '梯子推荐', '2026梯子推荐支柱文', '/articles/2026-ladder-recommendation-guide/', '支柱文章', '2026梯子推荐', ['梯子选择指南'], '左侧新手先看', 'P1'],
  ['梯子选择指南', '梯子推荐长尾', '信息学习', '按场景匹配梯子方案', '梯子推荐', '梯子推荐专栏', '/ladder/', '专题页', '梯子推荐', ['梯子购买指南'], '梯子推荐下拉菜单', 'P1'],
  ['梯子使用教程', '梯子推荐长尾', '教程操作', '从安装到导入订阅完整流程', '客户端教程', 'Clash完整入门指南', '/articles/clash-complete-beginner-guide/', '支柱文章', 'Clash完整入门指南', ['Clash新手教程'], 'Clash指南专题页', 'P1'],
  ['梯子购买指南', '梯子推荐长尾', '商业调研', '下单前核对周期、倍率与设备数', '梯子推荐', '新手如何选择梯子', '/articles/how-beginners-choose-ladder-2026/', '对比文章', '新手如何选择梯子', ['适合新手的梯子'], '左侧新手先看', 'P1'],
  ['梯子套餐比较', '梯子推荐长尾', '对比决策', '比较月付、年付与不限时流量包', '品牌大全', '12家机场品牌大全', '/brands/#compare', '专题页', '机场品牌大全', ['机场套餐价格'], '首页品牌数据库入口', 'P1'],
  ['梯子线路选择', '梯子推荐长尾', '信息学习', '区分IPLC、IEPL与BGP中转', '网络指南', 'IPLC、IEPL与中转线路的区别', '/articles/iplc-iepl-relay-difference/', '知识百科', 'IPLC与IEPL区别', ['专线机场'], '首页网络知识入口', 'P1'],
  ['梯子稳定性', '梯子推荐长尾', '信息学习', '判断晚高峰可用性与丢包表现', '稳定梯子', '2026稳定梯子推荐', '/articles/2026-stable-ladder-recommendation/', '对比文章', '2026稳定梯子推荐', ['稳定梯子'], '稳定梯子专题页', 'P1'],
  ['梯子速度', '梯子推荐长尾', '信息学习', '区分测速峰值与真实下载吞吐', '梯子推荐', '2026高速梯子推荐', '/articles/2026-fast-ladder-recommendation/', '对比文章', '2026高速梯子推荐', ['高速梯子'], '梯子专栏', 'P2'],
  ['梯子延迟', '梯子推荐长尾', '信息学习', '理解毫秒延迟与网页加载关系', '网络指南', '节点延迟、丢包与实际速度的区别', '/articles/latency-packet-loss-vs-speed/', '知识百科', '节点延迟与实际速度', ['网络丢包'], '网络指南专题', 'P2'],
  ['梯子丢包', '梯子推荐长尾', '故障解决', '排查高丢包导致的视频卡顿', '网络指南', '节点延迟、丢包与实际速度的区别', '/articles/latency-packet-loss-vs-speed/', '知识百科', '节点延迟与实际速度', ['晚高峰卡顿'], '故障课堂', 'P2'],
  ['梯子晚高峰', '梯子推荐长尾', '信息学习', '了解20:00-23:00降速原因', '网络指南', '晚高峰网络速度下降的原因', '/articles/evening-peak-speed-drop-reasons/', '知识百科', '晚高峰降速原因', ['Clash晚高峰卡顿'], '网络指南专题', 'P1'],
  ['梯子节点选择', '梯子推荐长尾', '信息学习', '按地区与用途挑选合适节点', '机场推荐', '机场节点数量越多越好吗', '/articles/airport-node-count-more-is-better/', '对比文章', '机场节点数量', ['节点地区选择'], '机场推荐专栏', 'P2'],
  ['梯子流量套餐', '梯子推荐长尾', '信息学习', '估算月度流量与合理档位', '网络指南', '机场套餐流量、倍率与带宽指南', '/articles/airport-traffic-multiplier-bandwidth-guide/', '知识百科', '机场流量倍率', ['套餐流量计算'], '网络指南专题', 'P2'],
  ['梯子月付推荐', '梯子推荐长尾', '商业调研', '低风险月付试错策略', '机场推荐', '月付机场推荐', '/articles/monthly-airport-recommendation/', '对比文章', '月付机场推荐', ['机场月付推荐'], '机场推荐下拉菜单', 'P1'],
  ['梯子年付推荐', '梯子推荐长尾', '商业调研', '评估年付性价比与风险边界', '机场推荐', '年付机场选择指南', '/articles/yearly-airport-guide/', '对比文章', '年付机场选择指南', ['机场年付推荐'], '机场推荐下拉菜单', 'P1'],
  ['适合新手的梯子', '梯子推荐长尾', '商业调研', '零基础快速上手的梯子与客户端', '梯子推荐', '新手如何选择梯子', '/articles/how-beginners-choose-ladder-2026/', '对比文章', '新手如何选择梯子', ['Clash新手教程'], '左侧新手先看', 'P1'],
  ['适合长期使用的梯子', '梯子推荐长尾', '商业调研', '长期高频使用关注稳定性与冗余', '稳定梯子', '2026稳定梯子推荐', '/articles/2026-stable-ladder-recommendation/', '对比文章', '2026稳定梯子推荐', ['双订阅备用'], '稳定梯子专题', 'P1'],
  ['多设备梯子推荐', '梯子推荐长尾', '商业调研', '电脑手机平板同时在线注意事项', '梯子推荐', '多设备梯子与机场使用指南', '/articles/multi-device-airport-usage-guide/', '对比文章', '多设备梯子推荐', ['多设备机场'], '梯子专栏', 'P1'],
  ['2026稳定梯子', '梯子推荐长尾', '商业调研', '2026晚高峰稳定网络方案', '稳定梯子', '稳定梯子推荐专题', '/stable-airport/', '专题页', '稳定梯子推荐', ['稳定机场推荐'], '2026专题页', 'P1'],
  ['电脑梯子推荐', '梯子推荐长尾', '商业调研', 'Windows与macOS桌面梯子配置', '客户端教程', 'Windows Clash客户端对比', '/articles/windows-clash-clients-comparison/', '教程文章', 'Windows Clash客户端', ['Clash Verge Rev'], '客户端专栏', 'P2'],
  ['手机梯子推荐', '梯子推荐长尾', '商业调研', 'iOS与Android移动端代理选择', '客户端教程', 'Android安卓Clash客户端选择指南', '/articles/android-clash-clients-comparison/', '教程文章', 'Android Clash客户端', ['iPhone机场订阅'], '客户端专栏', 'P2'],
  ['梯子怎么看性价比', '梯子推荐长尾', '信息学习', '折算单价、倍率与实际可用度', '机场推荐', '如何阅读机场套餐表', '/articles/how-to-read-airport-pricing-table/', '对比文章', '如何阅读机场套餐表', ['便宜梯子推荐'], '机场推荐专栏', 'P2'],
  ['梯子和机场有什么区别', '梯子推荐长尾', '信息学习', '厘清梯子、机场与客户端概念', 'FAQ', '常见问题 FAQ', '/faq/#selection', 'FAQ页', '常见问题 FAQ', ['什么是机场'], '右侧热门FAQ速览', 'P1'],
  ['科研学习梯子推荐', '梯子推荐长尾', '商业调研', 'Google学术与开发文档稳定访问', '稳定梯子', '2026稳定梯子推荐', '/articles/2026-stable-ladder-recommendation/', '对比文章', '2026稳定梯子推荐', ['稳定梯子'], '稳定梯子专题', 'P2'],

  // 机场推荐长尾 (34)
  ['机场推荐排行榜', '机场推荐长尾', '对比决策', '查看12家机场统一档案汇总', '机场排行榜', '2026机场排行榜', '/airport-ranking/', '专题页', '机场排行榜', ['机场评测'], '机场推荐专题', 'P1'],
  ['机场哪个好', '机场推荐长尾', '对比决策', '结合预算与线路比较机场差异', '机场推荐', '2026机场推荐指南支柱文', '/articles/2026-airport-recommendation-guide/', '支柱文章', '2026机场推荐', ['机场怎么选择'], '机场推荐专题', 'P1'],
  ['机场怎么选择', '机场推荐长尾', '信息学习', '按计费周期与线路挑选机场', '机场推荐', '2026机场推荐指南支柱文', '/articles/2026-airport-recommendation-guide/', '支柱文章', '2026机场推荐', ['机场购买注意事项'], '左侧推荐阅读', 'P1'],
  ['机场评测', '机场推荐长尾', '对比决策', '查阅12家机场结构化品牌资料', '品牌大全', '12家机场品牌大全', '/brands/', '专题页', '机场品牌大全', ['机场对比'], '机场推荐下拉菜单', 'P1'],
  ['机场对比', '机场推荐长尾', '对比决策', '两两横向对比套餐与线路参数', '品牌大全', '12家机场品牌大全对比工具', '/brands/#compare', '专题页', '机场对比', ['机场价格比较'], '首页与品牌大全', 'P1'],
  ['机场套餐价格', '机场推荐长尾', '对比决策', '核对月付、年付与一次性参考价', '机场推荐', '如何阅读机场套餐表', '/articles/how-to-read-airport-pricing-table/', '对比文章', '如何阅读机场套餐表', ['机场价格比较'], '机场推荐专栏', 'P1'],
  ['机场月付推荐', '机场推荐长尾', '商业调研', '优先月付试错验证本地宽带', '机场推荐', '月付机场推荐', '/articles/monthly-airport-recommendation/', '对比文章', '月付机场推荐', ['月付机场'], '机场推荐下拉菜单', 'P1'],
  ['机场年付推荐', '机场推荐长尾', '商业调研', '年付方案风险核查与适用人群', '机场推荐', '年付机场选择指南', '/articles/yearly-airport-guide/', '对比文章', '年付机场选择指南', ['年付机场'], '机场推荐下拉菜单', 'P1'],
  ['便宜机场推荐', '机场推荐长尾', '商业调研', '低预算平价机场与防坑指南', '便宜机场', '便宜机场推荐专题', '/cheap-airport/', '专题页', '便宜机场推荐', ['便宜梯子推荐'], '梯子推荐下拉菜单', 'P1'],
  ['稳定机场推荐', '机场推荐长尾', '商业调研', '晚高峰不掉线的稳定机场特征', '稳定梯子', '稳定梯子推荐专题', '/stable-airport/', '专题页', '稳定梯子推荐', ['稳定梯子'], '左侧关键词标签', 'P1'],
  ['高速机场推荐', '机场推荐长尾', '商业调研', '大带宽低抖动机场选购参考', '梯子推荐', '2026高速梯子推荐', '/articles/2026-fast-ladder-recommendation/', '对比文章', '2026高速梯子推荐', ['高速梯子'], '梯子推荐专栏', 'P1'],
  ['不限时流量机场', '机场推荐长尾', '商业调研', '低频备用按量计费机场指南', '机场推荐', '不限时流量机场推荐', '/articles/unlimited-time-traffic-airport/', '对比文章', '不限时流量机场', ['按量计费机场'], '机场推荐下拉菜单', 'P1'],
  ['机场流量套餐', '机场推荐长尾', '信息学习', '理解月流量重置与按量包差异', '网络指南', '机场套餐流量、倍率与带宽指南', '/articles/airport-traffic-multiplier-bandwidth-guide/', '知识百科', '机场流量倍率', ['机场套餐怎么选'], '网络指南专栏', 'P2'],
  ['机场流量倍率', '机场推荐长尾', '信息学习', '搞懂1x、2x与0.5x计费倍率', '网络指南', '机场套餐流量、倍率与带宽指南', '/articles/airport-traffic-multiplier-bandwidth-guide/', '知识百科', '机场流量倍率', ['1x倍率是什么意思'], '网络指南下拉菜单', 'P1'],
  ['机场线路', '机场推荐长尾', '信息学习', '对比直连、BGP中转与IPLC/IEPL', '网络指南', 'IPLC、IEPL与中转线路的区别', '/articles/iplc-iepl-relay-difference/', '知识百科', 'IPLC与IEPL区别', ['机场节点'], '网络知识百科', 'P1'],
  ['机场节点', '机场推荐长尾', '信息学习', '看懂节点地区、入口与负载关系', '机场推荐', '机场节点数量越多越好吗', '/articles/airport-node-count-more-is-better/', '对比文章', '机场节点数量', ['节点地区选择'], '机场推荐专栏', 'P2'],
  ['机场协议', '机场推荐长尾', '信息学习', '了解机场常见代理传输协议', '网络指南', '代理协议全面对比', '/articles/proxy-protocols-comparison-wiki/', '知识百科', '代理协议对比', ['VLESS协议', 'Trojan协议'], '网络知识百科', 'P1'],
  ['IPLC机场', '机场推荐长尾', '商业调研', '了解采用IPLC专线的机场特点', '网络指南', 'IPLC专线是什么', '/articles/iplc-private-line-wiki/', '知识百科', 'IPLC专线是什么', ['专线机场'], '网络指南下拉菜单', 'P1'],
  ['IEPL机场', '机场推荐长尾', '商业调研', '了解采用IEPL以太网专线的机场', '网络指南', 'IPLC、IEPL与中转线路的区别', '/articles/iplc-iepl-relay-difference/', '知识百科', 'IPLC与IEPL区别', ['IPLC机场'], '网络指南下拉菜单', 'P1'],
  ['BGP中转机场', '机场推荐长尾', '信息学习', '了解三网优化BGP中转原理', '网络指南', 'BGP中转线路是什么', '/articles/bgp-relay-line-explained/', '知识百科', 'BGP中转线路是什么', ['中转线路'], '网络知识百科', 'P1'],
  ['专线机场', '机场推荐长尾', '商业调研', '专线与普通中转机场对比分析', '网络指南', 'IPLC专线是什么', '/articles/iplc-private-line-wiki/', '知识百科', 'IPLC专线是什么', ['IPLC机场', 'IEPL机场'], '网络指南专栏', 'P1'],
  ['多设备机场', '机场推荐长尾', '商业调研', '关注不限设备数与多端同步方案', '梯子推荐', '多设备梯子与机场使用指南', '/articles/multi-device-airport-usage-guide/', '对比文章', '多设备机场', ['边缘节点'], '品牌详情页', 'P1'],
  ['机场新手指南', '机场推荐长尾', '信息学习', '新手购买与配置机场完整流程', '梯子推荐', '新手如何选择梯子', '/articles/how-beginners-choose-ladder-2026/', '对比文章', '新手如何选择梯子', ['机场购买注意事项'], '左侧新手先看', 'P1'],
  ['机场购买注意事项', '机场推荐长尾', '信息学习', '避开超售、年付风险与优惠误区', '机场推荐', '如何阅读机场套餐表', '/articles/how-to-read-airport-pricing-table/', '对比文章', '如何阅读机场套餐表', ['机场怎么选择'], '机场推荐专题', 'P1'],
  ['机场套餐怎么选', '机场推荐长尾', '信息学习', '按月用量与设备数匹配合适套餐', '机场推荐', '如何阅读机场套餐表', '/articles/how-to-read-airport-pricing-table/', '对比文章', '如何阅读机场套餐表', ['机场套餐价格'], '机场推荐专栏', 'P2'],
  ['机场价格比较', '机场推荐长尾', '对比决策', '同屏核对12家机场参考价结构', '品牌大全', '12家机场品牌大全对比工具', '/brands/#compare', '专题页', '机场价格比较', ['机场对比'], '机场推荐下拉菜单', 'P1'],
  ['机场订阅教程', '机场推荐长尾', '教程操作', '复制订阅链接并导入各类客户端', '客户端教程', 'Clash Verge Rev订阅导入教程', '/articles/clash-verge-rev-subscription-import/', '教程文章', 'Clash订阅导入', ['Clash机场订阅'], '客户端下拉菜单', 'P1'],
  ['边缘节点与极连云对比', '机场推荐长尾', '对比决策', '对比第一与第二推荐品牌差异', '机场推荐', '边缘节点与极连云对比', '/articles/edgenova-vs-jilianyun-comparison/', '对比文章', '边缘节点与极连云对比', ['边缘节点', '极连云'], '首页三大对比区', 'P1'],
  ['边缘节点与光年梯对比', '机场推荐长尾', '对比决策', '对比通用协议与VLESS/Hysteria 2', '机场推荐', '边缘节点与光年梯对比', '/articles/edgenova-vs-guangnianti-comparison/', '对比文章', '边缘节点与光年梯对比', ['边缘节点', '光年梯'], '首页三大对比区', 'P1'],
  ['极连云与光年梯对比', '机场推荐长尾', '对比决策', '对比大流量不限时包与物理专线', '机场推荐', '极连云与光年梯对比', '/articles/jilianyun-vs-guangnianti-comparison/', '对比文章', '极连云与光年梯对比', ['极连云', '光年梯'], '首页三大对比区', 'P1'],
  ['机场节点数量越多越好吗', '机场推荐长尾', '信息学习', '分析节点数量与晚高峰质量关系', '机场推荐', '机场节点数量越多越好吗', '/articles/airport-node-count-more-is-better/', '对比文章', '机场节点数量', ['机场节点'], '机场推荐专栏', 'P2'],
  ['如何阅读机场套餐表', '机场推荐长尾', '信息学习', '识破原价优惠码与倍率陷阱', '机场推荐', '如何阅读机场套餐表', '/articles/how-to-read-airport-pricing-table/', '对比文章', '如何阅读机场套餐表', ['机场套餐价格'], '机场推荐专栏', 'P2'],
  ['月付机场和年付机场区别', '机场推荐长尾', '对比决策', '对比月付灵活性与年付成本', '机场推荐', '年付机场选择指南', '/articles/yearly-airport-guide/', '对比文章', '年付机场选择指南', ['月付机场推荐'], '机场推荐专栏', 'P2'],
  ['按量计费机场推荐', '机场推荐长尾', '商业调研', '寻找长期不限时备用流量包', '机场推荐', '不限时流量机场推荐', '/articles/unlimited-time-traffic-airport/', '对比文章', '不限时流量机场', ['不限时流量机场'], '机场推荐专栏', 'P2'],

  // Clash机场长尾 (26)
  ['2026 Clash机场推荐', 'Clash机场长尾', '商业调研', '2026年支持Clash订阅的机场筛选', 'Clash机场', '2026 Clash机场推荐支柱文', '/articles/2026-clash-airport-recommendation/', '支柱文章', '2026 Clash机场推荐', ['Clash机场哪个好'], 'Clash机场专题', 'P0'],
  ['Clash机场排行榜', 'Clash机场长尾', '对比决策', '按Clash/Mihomo兼容性对照机场', 'Clash机场', '2026机场排行榜', '/airport-ranking/#clash-rank', '专题页', 'Clash机场排行榜', ['机场排行榜'], 'Clash机场下拉菜单', 'P1'],
  ['Clash机场哪个好', 'Clash机场长尾', '对比决策', '挑选规则与协议适配度高的机场', 'Clash机场', '2026 Clash机场推荐支柱文', '/articles/2026-clash-airport-recommendation/', '支柱文章', '2026 Clash机场推荐', ['Clash机场选择'], 'Clash机场专题', 'P1'],
  ['Clash机场订阅', 'Clash机场长尾', '教程操作', '获取并导入Clash YAML订阅链接', 'Clash机场', 'Clash完整入门指南', '/articles/clash-complete-beginner-guide/', '支柱文章', 'Clash完整入门指南', ['Clash订阅链接'], 'Clash指南专题', 'P1'],
  ['Clash机场选择', 'Clash机场长尾', '信息学习', '从协议、内核与规则选Clash机场', 'Clash机场', 'Clash机场与普通机场的区别', '/articles/clash-airport-vs-normal-airport/', '对比文章', 'Clash机场与普通机场的区别', ['支持Mihomo的机场'], 'Clash机场下拉菜单', 'P1'],
  ['Clash机场对比', 'Clash机场长尾', '对比决策', '对比不同Clash机场的协议支持', 'Clash机场', 'Clash机场专题', '/clash-airport/', '专题页', 'Clash机场', ['Clash机场推荐'], 'Clash机场专题', 'P1'],
  ['Clash支持什么协议', 'Clash机场长尾', '信息学习', '核对Mihomo内核支持的代理协议', '网络指南', '代理协议全面对比', '/articles/proxy-protocols-comparison-wiki/', '知识百科', '代理协议对比', ['Mihomo内核'], '右侧知识小卡', 'P1'],
  ['支持Mihomo的机场', 'Clash机场长尾', '商业调研', '筛选支持VLESS与Hysteria 2的机场', 'Clash机场', '支持Mihomo的机场怎么选', '/articles/how-to-choose-mihomo-airport/', '对比文章', '支持Mihomo的机场', ['Mihomo机场推荐'], 'Clash机场下拉菜单', 'P1'],
  ['Mihomo机场推荐', 'Clash机场长尾', '商业调研', '面向Clash Verge Rev/FlClash的机场', 'Clash机场', '支持Mihomo的机场怎么选', '/articles/how-to-choose-mihomo-airport/', '对比文章', '支持Mihomo的机场', ['Clash Meta机场'], 'Clash机场专题', 'P1'],
  ['Clash Verge Rev机场', 'Clash机场长尾', '商业调研', '适配Clash Verge Rev的机场选择', 'Clash机场', '2026 Clash机场推荐支柱文', '/articles/2026-clash-airport-recommendation/', '支柱文章', '2026 Clash机场推荐', ['Clash Verge Rev'], 'Clash机场专题', 'P1'],
  ['Clash订阅链接', 'Clash机场长尾', '教程操作', '了解Clash订阅地址格式与安全', '客户端教程', 'Clash Verge Rev订阅导入教程', '/articles/clash-verge-rev-subscription-import/', '教程文章', 'Clash订阅导入', ['Clash订阅怎么导入'], 'Clash指南专题', 'P1'],
  ['Clash订阅怎么导入', 'Clash机场长尾', '教程操作', '一步步将URL导入Clash客户端', '客户端教程', 'Clash Verge Rev订阅导入教程', '/articles/clash-verge-rev-subscription-import/', '教程文章', 'Clash订阅导入', ['订阅导入教程'], '左侧新手先看', 'P0'],
  ['Clash机场怎么使用', 'Clash机场长尾', '教程操作', '注册、拿订阅、选节点到联网全流程', '客户端教程', 'Clash完整入门指南', '/articles/clash-complete-beginner-guide/', '支柱文章', 'Clash完整入门指南', ['Clash新手教程'], 'Clash指南专题', 'P1'],
  ['Clash机场节点', 'Clash机场长尾', '教程操作', '在Clash客户端测速并切换节点', '客户端教程', 'Clash Verge Rev代理模式详解', '/articles/clash-verge-rev-proxy-modes/', '教程文章', 'Clash代理模式', ['延迟测速'], '客户端专栏', 'P2'],
  ['Clash机场套餐', 'Clash机场长尾', '商业调研', '比较支持Clash订阅的月付年付套餐', 'Clash机场', 'Clash机场专题', '/clash-airport/', '专题页', 'Clash机场', ['机场套餐价格'], 'Clash机场专题', 'P2'],
  ['Clash机场流量倍率', 'Clash机场长尾', '信息学习', '在Clash节点名识别1x与2x倍率', '网络指南', '机场套餐流量、倍率与带宽指南', '/articles/airport-traffic-multiplier-bandwidth-guide/', '知识百科', '机场流量倍率', ['1x倍率是什么意思'], '网络指南专栏', 'P2'],
  ['Clash机场更新订阅', 'Clash机场长尾', '教程操作', '手动与定时刷新Clash订阅列表', '客户端教程', 'Clash Verge Rev更新订阅教程', '/articles/clash-verge-rev-update-subscription/', '教程文章', 'Clash更新订阅', ['定时更新订阅'], '客户端专栏', 'P1'],
  ['Clash机场兼容性', 'Clash机场长尾', '信息学习', '判断机场配置与Mihomo兼容程度', 'Clash机场', '支持Mihomo的机场怎么选', '/articles/how-to-choose-mihomo-airport/', '对比文章', '支持Mihomo的机场', ['Mihomo内核'], 'Clash机场专栏', 'P2'],
  ['Clash订阅转换', 'Clash机场长尾', '教程操作', '了解Clash与Shadowrocket格式差异', 'Clash机场', 'Clash机场与Shadowrocket订阅的区别', '/articles/clash-airport-vs-shadowrocket-subscription/', '对比文章', 'Clash与Shadowrocket订阅区别', ['Shadowrocket订阅'], 'Clash机场专栏', 'P1'],
  ['Clash配置文件', 'Clash机场长尾', '教程操作', '理解YAML配置文件字段含义', '客户端教程', 'Clash YAML配置文件入门', '/articles/clash-yaml-config-basics/', '教程文章', 'Clash YAML入门', ['Clash YAML'], 'Clash指南专题', 'P1'],
  ['Clash YAML', 'Clash机场长尾', '教程操作', '阅读和修改基础YAML分流配置', '客户端教程', 'Clash YAML配置文件入门', '/articles/clash-yaml-config-basics/', '教程文章', 'Clash YAML入门', ['proxies', 'rules'], '网络知识百科', 'P1'],
  ['Clash规则配置', 'Clash机场长尾', '教程操作', '自定义Rule规则与Rule-Providers', '客户端教程', 'Clash规则配置入门', '/articles/clash-rules-and-rule-providers-guide/', '教程文章', 'Clash规则配置入门', ['规则分流'], '客户端专栏', 'P1'],
  ['Clash机场与普通机场的区别', 'Clash机场长尾', '信息学习', '对比YAML分流订阅与普通节点订阅', 'Clash机场', 'Clash机场与普通机场的区别', '/articles/clash-airport-vs-normal-airport/', '对比文章', 'Clash机场与普通机场的区别', ['Clash机场'], 'Clash机场下拉菜单', 'P1'],
  ['Clash机场与Shadowrocket订阅的区别', 'Clash机场长尾', '信息学习', '比较桌面Clash与iOS小火箭订阅', 'Clash机场', 'Clash机场与Shadowrocket订阅的区别', '/articles/clash-airport-vs-shadowrocket-subscription/', '对比文章', 'Clash与Shadowrocket订阅区别', ['iPhone机场订阅'], 'Clash机场专栏', 'P2'],
  ['支持Clash订阅的机场', 'Clash机场长尾', '商业调研', '查找原生提供Clash配置的机场', 'Clash机场', '2026 Clash机场推荐支柱文', '/articles/2026-clash-airport-recommendation/', '支柱文章', '2026 Clash机场推荐', ['Clash机场推荐'], 'Clash机场专题', 'P1'],
  ['Clash Meta机场', 'Clash机场长尾', '商业调研', '兼容原Clash.Meta(Mihomo)的机场', 'Clash机场', '支持Mihomo的机场怎么选', '/articles/how-to-choose-mihomo-airport/', '对比文章', '支持Mihomo的机场', ['Mihomo机场推荐'], 'Clash机场专栏', 'P2'],

  // 客户端教程 (24)
  ['Clash Verge Rev', '客户端教程', '教程操作', '下载安装并配置Clash Verge Rev', '客户端教程', 'Windows 11 Clash Verge Rev安装教程', '/articles/windows-11-clash-verge-rev-install/', '教程文章', 'Clash Verge Rev安装教程', ['Clash Verge Rev教程'], '客户端下拉菜单', 'P0'],
  ['Clash Verge Rev教程', '客户端教程', '教程操作', '完整掌握Clash Verge Rev日常使用', '客户端教程', 'Windows 11 Clash Verge Rev安装教程', '/articles/windows-11-clash-verge-rev-install/', '教程文章', 'Clash Verge Rev安装教程', ['Clash Verge Rev订阅导入'], '客户端专栏', 'P0'],
  ['Clash Verge Rev下载与安装', '客户端教程', '教程操作', 'Windows 11安装步骤与内核核对', '客户端教程', 'Windows 11 Clash Verge Rev安装教程', '/articles/windows-11-clash-verge-rev-install/', '教程文章', 'Clash Verge Rev安装教程', ['Windows Clash客户端'], '左侧新手先看', 'P1'],
  ['Clash Verge Rev订阅导入', '客户端教程', '教程操作', 'URL一键导入与本地YAML导入', '客户端教程', 'Clash Verge Rev订阅导入教程', '/articles/clash-verge-rev-subscription-import/', '教程文章', 'Clash Verge Rev订阅导入', ['Clash订阅导入'], '客户端专栏', 'P0'],
  ['Clash Verge Rev更新订阅', '客户端教程', '教程操作', '手动刷新与自动更新间隔配置', '客户端教程', 'Clash Verge Rev更新订阅教程', '/articles/clash-verge-rev-update-subscription/', '教程文章', 'Clash Verge Rev更新订阅', ['更新订阅'], '客户端专栏', 'P1'],
  ['Clash Verge Rev规则模式', '客户端教程', '教程操作', '开启Rule规则分流兼顾国内外速度', '客户端教程', 'Clash Verge Rev规则模式全局模式与直连模式', '/articles/clash-verge-rev-proxy-modes/', '教程文章', 'Clash Verge Rev代理模式', ['规则模式'], '客户端专栏', 'P1'],
  ['Clash Verge Rev全局模式', '客户端教程', '教程操作', '了解Global全局模式适用时机', '客户端教程', 'Clash Verge Rev规则模式全局模式与直连模式', '/articles/clash-verge-rev-proxy-modes/', '教程文章', 'Clash Verge Rev代理模式', ['全局模式'], '客户端专栏', 'P2'],
  ['Clash Verge Rev TUN', '客户端教程', '教程操作', '安装服务模式并开启TUN虚拟网卡', '客户端教程', 'Clash Verge Rev TUN模式详解', '/articles/clash-verge-rev-tun-mode/', '教程文章', 'Clash Verge Rev TUN模式', ['TUN模式是什么'], '客户端专栏', 'P1'],
  ['Mihomo内核', '客户端教程', '信息学习', '了解Mihomo内核演进与协议优势', '客户端教程', 'Mihomo内核是什么', '/articles/what-is-mihomo-core/', '知识百科', 'Mihomo内核是什么', ['Mihomo配置'], '网络知识百科', 'P1'],
  ['Mihomo配置', '客户端教程', '教程操作', '掌握Mihomo YAML代理组与规则集', '客户端教程', 'Clash规则配置入门', '/articles/clash-rules-and-rule-providers-guide/', '教程文章', 'Clash规则配置入门', ['Clash YAML'], '客户端专栏', 'P1'],
  ['FlClash教程', '客户端教程', '教程操作', '跨平台轻量化Mihomo客户端上手', '客户端教程', 'FlClash安装与使用', '/articles/flclash-install-and-usage/', '教程文章', 'FlClash安装与使用', ['Android Clash客户端'], '客户端下拉菜单', 'P1'],
  ['Clash Mi教程', '客户端教程', '教程操作', '简洁高效的Clash Mi订阅配置教程', '客户端教程', 'Clash Mi使用教程', '/articles/clash-mi-usage-guide/', '教程文章', 'Clash Mi使用教程', ['手机Clash配置'], '客户端下拉菜单', 'P1'],
  ['Shadowrocket教程', '客户端教程', '教程操作', 'iPhone小火箭订阅导入与分流设置', '客户端教程', 'iPhone Shadowrocket订阅导入', '/articles/iphone-shadowrocket-subscription-import/', '教程文章', 'Shadowrocket订阅导入', ['iPhone机场订阅'], '客户端下拉菜单', 'P1'],
  ['iPhone机场订阅', '客户端教程', '教程操作', '苹果手机导入机场订阅完整步骤', '客户端教程', 'iPhone Shadowrocket订阅导入', '/articles/iphone-shadowrocket-subscription-import/', '教程文章', 'Shadowrocket订阅导入', ['Shadowrocket教程'], '左侧新手先看', 'P1'],
  ['Windows Clash客户端', '客户端教程', '对比决策', '对比Win11下主流Clash客户端', '客户端教程', 'Windows Clash客户端对比', '/articles/windows-clash-clients-comparison/', '教程文章', 'Windows Clash客户端对比', ['Clash Verge Rev', 'FlClash'], '客户端专栏', 'P1'],
  ['Android Clash客户端', '客户端教程', '对比决策', '对比安卓端FlClash与Clash Mi', '客户端教程', 'Android安卓Clash客户端选择指南', '/articles/android-clash-clients-comparison/', '教程文章', 'Android安卓Clash客户端', ['FlClash教程', 'Clash Mi教程'], '客户端专栏', 'P1'],
  ['手机Clash配置', '客户端教程', '教程操作', '移动端安装与导入订阅指引', '客户端教程', 'Android安卓Clash客户端选择指南', '/articles/android-clash-clients-comparison/', '教程文章', 'Android安卓Clash客户端', ['iPhone机场订阅'], '客户端专栏', 'P2'],
  ['Clash客户端对比', '客户端教程', '对比决策', '对比各平台Clash客户端特点', '客户端教程', 'Windows Clash客户端对比', '/articles/windows-clash-clients-comparison/', '教程文章', 'Windows Clash客户端对比', ['Clash客户端选择指南'], '客户端专栏', 'P1'],
  ['Clash客户端选择指南', '客户端教程', '信息学习', '按操作系统挑选合适Mihomo客户端', '客户端教程', 'Clash客户端使用指南', '/clients/', '专题页', 'Clash客户端', ['Clash客户端对比'], '客户端专栏', 'P1'],
  ['Clash新手教程', '客户端教程', '教程操作', '零基础5步上手Clash代理工具', 'Clash入门', 'Clash新手入门专题', '/clash-guide/', '专题页', 'Clash新手教程', ['Clash完整入门指南'], '首页与左侧专栏', 'P0'],
  ['Clash完整入门指南', '客户端教程', '教程操作', '从内核到订阅与日常排障全指南', 'Clash入门', 'Clash完整入门指南支柱文', '/articles/clash-complete-beginner-guide/', '支柱文章', 'Clash完整入门指南', ['Clash新手教程'], 'Clash入门专题', 'P0'],
  ['Rule-Providers规则集教程', '客户端教程', '教程操作', '在Mihomo中使用远程规则集自动更新', '客户端教程', 'Clash规则配置入门', '/articles/clash-rules-and-rule-providers-guide/', '教程文章', 'Clash规则配置入门', ['Clash规则配置'], '网络知识百科', 'P2'],
  ['Clash直连模式怎么用', '客户端教程', '教程操作', '了解Direct直连模式适用场景', '客户端教程', 'Clash Verge Rev规则模式全局模式与直连模式', '/articles/clash-verge-rev-proxy-modes/', '教程文章', 'Clash Verge Rev代理模式', ['规则模式'], '客户端专栏', 'P2'],
  ['Clash系统代理开关', '客户端教程', '教程操作', '正确开启系统代理接管浏览器流量', '客户端教程', 'Windows 11 Clash Verge Rev安装教程', '/articles/windows-11-clash-verge-rev-install/', '教程文章', 'Clash Verge Rev安装教程', ['系统代理是什么'], '客户端专栏', 'P2'],

  // 网络与线路知识 (26)
  ['IPLC是什么', '网络与线路知识', '信息学习', '了解国际内网专线定义与优势', '网络知识百科', 'IPLC专线是什么', '/articles/iplc-private-line-wiki/', '知识百科', 'IPLC专线是什么', ['IPLC与IEPL区别'], '网络知识百科', 'P1'],
  ['IEPL是什么', '网络与线路知识', '信息学习', '了解国际以太网专线原理', '网络知识百科', 'IPLC、IEPL与中转线路的区别', '/articles/iplc-iepl-relay-difference/', '知识百科', 'IPLC与IEPL区别', ['IEPL机场'], '网络知识百科', 'P1'],
  ['IPLC与IEPL区别', '网络与线路知识', '信息学习', '系统比较IPLC、IEPL与中转差异', '网络知识百科', 'IPLC、IEPL与中转线路的区别', '/articles/iplc-iepl-relay-difference/', '知识百科', 'IPLC与IEPL区别', ['IPLC是什么', 'IEPL是什么'], '网络指南下拉菜单', 'P1'],
  ['BGP中转是什么', '网络与线路知识', '信息学习', '了解三网优化BGP中转入口机制', '网络知识百科', 'BGP中转线路是什么', '/articles/bgp-relay-line-explained/', '知识百科', 'BGP中转线路是什么', ['中转线路'], '网络知识百科', 'P1'],
  ['专线是什么', '网络与线路知识', '信息学习', '区分跨境专线与公网直连链路', '网络知识百科', 'IPLC专线是什么', '/articles/iplc-private-line-wiki/', '知识百科', 'IPLC专线是什么', ['专线机场'], '网络知识百科', 'P2'],
  ['节点倍率是什么', '网络与线路知识', '信息学习', '理解机场流量倍率计费规则', '网络知识百科', '机场套餐流量、倍率与带宽指南', '/articles/airport-traffic-multiplier-bandwidth-guide/', '知识百科', '机场流量倍率', ['1x倍率是什么意思'], '网络知识百科', 'P1'],
  ['1x倍率是什么意思', '网络与线路知识', '信息学习', '弄懂1:1流量计费与高倍率区别', '网络知识百科', '机场套餐流量、倍率与带宽指南', '/articles/airport-traffic-multiplier-bandwidth-guide/', '知识百科', '机场流量倍率', ['流量倍率怎么算'], '右侧小知识卡', 'P1'],
  ['流量倍率怎么算', '网络与线路知识', '信息学习', '核算2x与0.5x节点的实际流量成本', '网络知识百科', '机场套餐流量、倍率与带宽指南', '/articles/airport-traffic-multiplier-bandwidth-guide/', '知识百科', '机场流量倍率', ['节点倍率是什么'], '网络指南专栏', 'P2'],
  ['节点延迟是什么', '网络与线路知识', '信息学习', '正确解读Clash测速毫秒数含义', '网络知识百科', '节点延迟、丢包与实际速度的区别', '/articles/latency-packet-loss-vs-speed/', '知识百科', '节点延迟与实际速度', ['节点速度怎么看'], '网络知识百科', 'P1'],
  ['网络丢包是什么', '网络与线路知识', '信息学习', '理解丢包率对TCP重传与卡顿影响', '网络知识百科', '节点延迟、丢包与实际速度的区别', '/articles/latency-packet-loss-vs-speed/', '知识百科', '节点延迟与实际速度', ['梯子丢包'], '网络知识百科', 'P1'],
  ['节点速度怎么看', '网络与线路知识', '信息学习', '区分单线程、多线程与晚高峰实速', '网络知识百科', '节点延迟、丢包与实际速度的区别', '/articles/latency-packet-loss-vs-speed/', '知识百科', '节点延迟与实际速度', ['晚高峰降速'], '网络知识百科', 'P2'],
  ['DNS是什么', '网络与线路知识', '信息学习', '了解域名解析在代理中的关键作用', '网络知识百科', 'DNS异常与网络解析问题', '/articles/dns-issues-and-resolution/', '知识百科', 'DNS异常与网络解析', ['Fake-IP'], '网络知识百科', 'P1'],
  ['DNS污染与解析异常', '网络与线路知识', '故障解决', '配置加密DoH/DoT与Fake-IP防污染', '网络知识百科', 'DNS异常与网络解析问题', '/articles/dns-issues-and-resolution/', '知识百科', 'DNS异常与网络解析', ['Clash DNS异常'], '网络指南下拉菜单', 'P1'],
  ['代理协议是什么', '网络与线路知识', '信息学习', '了解加密代理传输协议基本概念', '网络知识百科', '代理协议全面对比', '/articles/proxy-protocols-comparison-wiki/', '知识百科', '代理协议对比', ['Shadowsocks协议'], '网络知识百科', 'P1'],
  ['Shadowsocks协议', '网络与线路知识', '信息学习', '经典轻量加密协议特点与兼容性', '网络知识百科', '代理协议全面对比', '/articles/proxy-protocols-comparison-wiki/', '知识百科', '代理协议对比', ['Trojan协议'], '网络知识百科', 'P2'],
  ['V2Ray协议', '网络与线路知识', '信息学习', 'VMess协议架构与时间同步要求', '网络知识百科', '代理协议全面对比', '/articles/proxy-protocols-comparison-wiki/', '知识百科', '代理协议对比', ['VLESS协议'], '网络知识百科', 'P2'],
  ['Trojan协议', '网络与线路知识', '信息学习', '伪装标准HTTPS TLS流量的协议原理', '网络知识百科', '代理协议全面对比', '/articles/proxy-protocols-comparison-wiki/', '知识百科', '代理协议对比', ['Shadowsocks协议'], '网络知识百科', 'P2'],
  ['VLESS协议', '网络与线路知识', '信息学习', '无冗余加密与Reality抗特征优势', '网络知识百科', '代理协议全面对比', '/articles/proxy-protocols-comparison-wiki/', '知识百科', '代理协议对比', ['Mihomo内核'], '网络知识百科', 'P1'],
  ['Hysteria 2协议', '网络与线路知识', '信息学习', '基于QUIC的弱网高吞吐传输协议', '网络知识百科', '代理协议全面对比', '/articles/proxy-protocols-comparison-wiki/', '知识百科', '代理协议对比', ['光年梯'], '网络知识百科', 'P1'],
  ['Mihomo内核是什么', '网络与线路知识', '信息学习', '全面了解原Clash.Meta更名Mihomo', '网络知识百科', 'Mihomo内核是什么', '/articles/what-is-mihomo-core/', '知识百科', 'Mihomo内核是什么', ['Mihomo配置'], '网络知识百科', 'P1'],
  ['代理规则是什么', '网络与线路知识', '信息学习', '理解域名、IP与GEOIP分流匹配逻辑', '网络知识百科', 'Clash规则配置入门', '/articles/clash-rules-and-rule-providers-guide/', '教程文章', 'Clash规则配置入门', ['规则模式与全局模式区别'], '网络知识百科', 'P2'],
  ['TUN模式是什么', '网络与线路知识', '信息学习', '虚拟网卡底层接管系统流量原理', '客户端教程', 'Clash Verge Rev TUN模式详解', '/articles/clash-verge-rev-tun-mode/', '教程文章', 'Clash Verge Rev TUN模式', ['系统代理是什么'], '网络知识百科', 'P1'],
  ['系统代理是什么', '网络与线路知识', '信息学习', '应用层HTTP/SOCKS5系统代理机制', '客户端教程', 'Clash Verge Rev TUN模式详解', '/articles/clash-verge-rev-tun-mode/', '教程文章', 'Clash Verge Rev TUN模式', ['TUN模式是什么'], '网络知识百科', 'P2'],
  ['规则模式与全局模式区别', '网络与线路知识', '信息学习', '对比Rule与Global分流方式及流量耗用', '客户端教程', 'Clash Verge Rev规则模式全局模式与直连模式', '/articles/clash-verge-rev-proxy-modes/', '教程文章', 'Clash Verge Rev代理模式', ['Clash规则模式'], '客户端专栏', 'P1'],
  ['网络知识百科', '网络与线路知识', '信息学习', '一站查阅10大代理与网络核心术语', '网络知识百科', '网络技术知识百科', '/wiki/', '专题页', '网络知识百科', ['IPLC是什么', 'Mihomo内核是什么'], '导航与页脚资源', 'P1'],
  ['Fake-IP模式原理', '网络与线路知识', '信息学习', '了解Clash Fake-IP加速解析机制', '网络知识百科', 'DNS异常与网络解析问题', '/articles/dns-issues-and-resolution/', '知识百科', 'DNS异常与网络解析', ['DNS是什么'], '网络知识百科', 'P2'],

  // 故障排查 (28)
  ['Clash节点超时怎么办', '故障排查', '故障解决', '系统排查节点Timeout与连不通', '故障课堂', 'Clash节点超时怎么办', '/articles/clash-node-timeout-fix/', '故障文章', 'Clash节点超时怎么办', ['Clash节点全部超时'], '故障课堂下拉菜单', 'P0'],
  ['Clash无法连接网络', '故障排查', '故障解决', '排查代理开启后断网与端口冲突', '故障课堂', 'Clash系统代理无法连接怎么办', '/articles/clash-system-proxy-cannot-connect/', '故障文章', 'Clash系统代理无法连接', ['Clash系统代理无法使用'], '故障课堂专栏', 'P0'],
  ['Clash订阅导入失败', '故障排查', '故障解决', '修复订阅格式报错与YAML异常', '故障课堂', 'Clash订阅导入失败怎么办', '/articles/clash-subscription-import-failed/', '故障文章', 'Clash订阅导入失败', ['无效订阅格式'], '故障课堂下拉菜单', 'P0'],
  ['Clash订阅更新失败', '故障排查', '故障解决', '解决拉取超时、证书与代理更新开关', '故障课堂', 'Clash更新订阅失败怎么办', '/articles/clash-subscription-update-failed/', '故障文章', 'Clash更新订阅失败', ['Clash无法更新配置'], '故障课堂专栏', 'P0'],
  ['Clash节点全部超时', '故障排查', '故障解决', 'Windows下全节点Timeout深度排障', '故障课堂', 'Clash节点全部超时怎么办', '/articles/clash-all-nodes-timeout-windows-fix/', '故障文章', 'Clash节点全部超时', ['系统时间同步'], '故障课堂专栏', 'P0'],
  ['Clash无法更新配置', '故障排查', '故障解决', '排查订阅域名被阻断或本地代理冲突', '故障课堂', 'Clash更新订阅失败怎么办', '/articles/clash-subscription-update-failed/', '故障文章', 'Clash更新订阅失败', ['Clash订阅更新失败'], '故障课堂专栏', 'P1'],
  ['Clash TUN无法启动', '故障排查', '故障解决', '修复服务模式权限与Wintun网卡驱动', '故障课堂', 'TUN虚拟网卡无法工作怎么办', '/articles/tun-virtual-nic-not-working/', '故障文章', 'TUN虚拟网卡无法工作', ['服务模式未启动'], '故障课堂下拉菜单', 'P1'],
  ['Clash DNS异常', '故障排查', '故障解决', '解决网页解析慢、污染与Fake-IP故障', '故障课堂', 'DNS异常与网络解析问题', '/articles/dns-issues-and-resolution/', '知识百科', 'DNS异常与网络解析', ['DNS污染与解析异常'], '故障课堂下拉菜单', 'P1'],
  ['Clash无法打开Google', '故障排查', '故障解决', '排查能连节点却打不开Google问题', '故障课堂', 'Clash连上节点却打不开Google怎么办', '/articles/clash-cannot-open-google-fix/', '故障文章', 'Clash无法打开Google', ['QUIC协议冲突'], '故障课堂专栏', 'P1'],
  ['Clash无法连接ChatGPT', '故障排查', '故障解决', '排查OpenAI地区限制与节点风控', '故障课堂', 'ChatGPT、Gemini连接异常排查', '/articles/chatgpt-gemini-connection-troubleshooting/', '故障文章', 'ChatGPT与Gemini排查', ['AI连接指南'], '故障课堂下拉菜单', 'P0'],
  ['Clash无法连接Gemini', '故障排查', '故障解决', '排查Google Gemini地区不可用与IPv6', '故障课堂', 'ChatGPT、Gemini连接异常排查', '/articles/chatgpt-gemini-connection-troubleshooting/', '故障文章', 'ChatGPT与Gemini排查', ['Clash无法连接ChatGPT'], '故障课堂专栏', 'P1'],
  ['Clash显示IP地区错误', '故障排查', '故障解决', '修正Google定位漂移与送中问题', '故障课堂', 'Google显示IP地区不正确怎么办', '/articles/google-wrong-ip-region-fix/', '故障文章', 'Google显示IP地区不正确', ['Google送中'], '故障课堂专栏', 'P1'],
  ['Clash规则模式失效', '故障排查', '故障解决', '修复国内走代理或海外不走代理异常', '故障课堂', 'Clash规则模式失效怎么办', '/articles/clash-rule-mode-not-working-fix/', '故障文章', 'Clash规则模式失效', ['规则分流异常'], '故障课堂专栏', 'P1'],
  ['Clash系统代理无法使用', '故障排查', '故障解决', '解决7897端口占用与浏览器插件冲突', '故障课堂', 'Clash系统代理无法连接怎么办', '/articles/clash-system-proxy-cannot-connect/', '故障文章', 'Clash系统代理无法连接', ['Clash无法连接网络'], '故障课堂专栏', 'P1'],
  ['Clash连接速度慢', '故障排查', '故障解决', '定位慢速根因：线路、协议或本地WiFi', '故障课堂', 'Clash连接速度慢与延迟高怎么办', '/articles/clash-slow-speed-high-latency-fix/', '故障文章', 'Clash连接速度慢', ['Clash延迟高'], '故障课堂专栏', 'P1'],
  ['Clash晚高峰卡顿', '故障排查', '故障解决', '优化20:00-23:00晚高峰卡顿与掉线', '故障课堂', 'Clash晚高峰卡顿与丢包怎么办', '/articles/clash-evening-peak-lag-optimization/', '故障文章', 'Clash晚高峰卡顿', ['Clash丢包怎么办'], '故障课堂专栏', 'P1'],
  ['Clash延迟高', '故障排查', '故障解决', '切换低延迟入口与检查本地网络抖动', '故障课堂', 'Clash连接速度慢与延迟高怎么办', '/articles/clash-slow-speed-high-latency-fix/', '故障文章', 'Clash连接速度慢', ['Clash连接速度慢'], '故障课堂专栏', 'P1'],
  ['Clash丢包怎么办', '故障排查', '故障解决', '应对晚高峰丢包与启用自动测速组', '故障课堂', 'Clash晚高峰卡顿与丢包怎么办', '/articles/clash-evening-peak-lag-optimization/', '故障文章', 'Clash晚高峰卡顿', ['节点丢包'], '故障课堂专栏', 'P1'],
  ['iPhone代理无法连接', '故障排查', '故障解决', '排查iOS VPN权限、分流与节点超时', '故障课堂', 'iPhone代理无法连接与Shadowrocket订阅失败', '/articles/iphone-shadowrocket-cannot-connect-fix/', '故障文章', 'iPhone代理无法连接', ['Shadowrocket订阅失败'], '故障课堂专栏', 'P1'],
  ['Shadowrocket订阅失败', '故障排查', '故障解决', '修复小火箭拉取订阅报错与超时', '故障课堂', 'iPhone代理无法连接与Shadowrocket订阅失败', '/articles/iphone-shadowrocket-cannot-connect-fix/', '故障文章', 'iPhone代理无法连接', ['iPhone机场订阅'], '故障课堂专栏', 'P1'],
  ['Clash打开后国内网站打不开', '故障排查', '故障解决', '排查全局模式误开或规则失效', '故障课堂', 'Clash规则模式失效怎么办', '/articles/clash-rule-mode-not-working-fix/', '故障文章', 'Clash规则模式失效', ['规则模式'], '故障课堂专栏', 'P2'],
  ['Clash有延迟但打不开网页', '故障排查', '故障解决', '核查时间同步、DNS与浏览器QUIC', '故障课堂', 'Clash连上节点却打不开Google怎么办', '/articles/clash-cannot-open-google-fix/', '故障文章', 'Clash无法打开Google', ['Clash节点超时怎么办'], '故障课堂专栏', 'P2'],
  ['Wintun虚拟网卡驱动异常', '故障排查', '故障解决', '重装Clash服务模式并放行防火墙', '故障课堂', 'TUN虚拟网卡无法工作怎么办', '/articles/tun-virtual-nic-not-working/', '故障文章', 'TUN虚拟网卡无法工作', ['Clash TUN无法启动'], '故障课堂专栏', 'P2'],
  ['SwitchyOmega与Clash端口冲突', '故障排查', '故障解决', '统一浏览器插件与Clash混合端口', '故障课堂', 'Clash系统代理无法连接怎么办', '/articles/clash-system-proxy-cannot-connect/', '故障文章', 'Clash系统代理无法连接', ['Clash系统代理无法使用'], '故障课堂专栏', 'P2'],
  ['终端Git不走Clash代理怎么办', '故障排查', '故障解决', '启用TUN模式或配置终端代理变量', '客户端教程', 'Clash Verge Rev TUN模式详解', '/articles/clash-verge-rev-tun-mode/', '教程文章', 'Clash Verge Rev TUN模式', ['TUN模式是什么'], '客户端专栏', 'P2'],
  ['订阅链接提示SSL证书错误', '故障排查', '故障解决', '核查系统时间、根证书与代理更新', '故障课堂', 'Clash更新订阅失败怎么办', '/articles/clash-subscription-update-failed/', '故障文章', 'Clash更新订阅失败', ['Clash订阅更新失败'], '故障课堂专栏', 'P2'],
  ['ChatGPT提示Access Denied解决', '故障排查', '故障解决', '切换纯净地区节点并清理浏览器缓存', '故障课堂', 'ChatGPT、Gemini连接异常排查', '/articles/chatgpt-gemini-connection-troubleshooting/', '故障文章', 'ChatGPT与Gemini排查', ['Clash无法连接ChatGPT'], '故障课堂专栏', 'P2'],
  ['Google出现人机验证频繁怎么办', '故障排查', '故障解决', '更换共享负载较低的落地节点', '故障课堂', 'Google显示IP地区不正确怎么办', '/articles/google-wrong-ip-region-fix/', '故障文章', 'Google显示IP地区不正确', ['Clash显示IP地区错误'], '故障课堂专栏', 'P2'],

  // 12家机场品牌实体词 (40)
  ['边缘节点', '品牌实体词', '品牌查询', '了解边缘节点EdgeNova完整资料', '品牌详情', '边缘节点品牌详情页', '/brands/bianyuanjiedian/', '品牌详情页', '边缘节点', ['边缘节点机场', 'EdgeNova'], '首页第一主推与左右栏', 'P0'],
  ['边缘节点机场', '品牌实体词', '品牌查询', '查询边缘节点套餐、线路与入口', '品牌详情', '边缘节点品牌详情页', '/brands/bianyuanjiedian/', '品牌详情页', '边缘节点', ['边缘节点怎么样', '边缘节点注册'], '机场推荐专题', 'P0'],
  ['边缘节点怎么样', '品牌实体词', '品牌查询', '评估边缘节点IPLC专线与1x倍率', '品牌详情', '边缘节点品牌详情页', '/brands/bianyuanjiedian/', '品牌详情页', '边缘节点', ['边缘节点套餐'], '品牌大全', 'P0'],
  ['边缘节点套餐价格', '品牌实体词', '品牌查询', '核对月付¥22与年付/不限时参考', '品牌详情', '边缘节点品牌详情页', '/brands/bianyuanjiedian/#plans', '品牌详情页', '边缘节点', ['边缘节点优惠码'], '品牌详情页', 'P1'],
  ['EdgeNova机场', '品牌实体词', '品牌查询', '英文品牌名检索边缘节点资料', '品牌详情', '边缘节点品牌详情页', '/brands/bianyuanjiedian/', '品牌详情页', '边缘节点', ['边缘节点'], '品牌大全', 'P1'],

  ['极连云', '品牌实体词', '品牌查询', '了解极连云JiLianYun完整资料', '品牌详情', '极连云品牌详情页', '/brands/jilianyun/', '品牌详情页', '极连云', ['极连云机场', 'JiLianYun'], '首页第二推荐与右侧榜', 'P0'],
  ['极连云机场', '品牌实体词', '品牌查询', '查询极连云IPLC+BGP与150+节点', '品牌详情', '极连云品牌详情页', '/brands/jilianyun/', '品牌详情页', '极连云', ['极连云怎么样'], '机场推荐专题', 'P0'],
  ['极连云怎么样', '品牌实体词', '品牌查询', '评估极连云大流量梯队与不限时包', '品牌详情', '极连云品牌详情页', '/brands/jilianyun/', '品牌详情页', '极连云', ['极连云套餐'], '品牌大全', 'P1'],
  ['极连云套餐价格', '品牌实体词', '品牌查询', '核对月付¥18起、年付体验与600GB包', '品牌详情', '极连云品牌详情页', '/brands/jilianyun/#plans', '品牌详情页', '极连云', ['极连云'], '品牌详情页', 'P1'],

  ['光年梯', '品牌实体词', '品牌查询', '了解光年梯Lightyear完整资料', '品牌详情', '光年梯品牌详情页', '/brands/guangnianti/', '品牌详情页', '光年梯', ['光年梯机场', 'Lightyear'], '首页第三推荐与右侧榜', 'P0'],
  ['光年梯机场', '品牌实体词', '品牌查询', '查询光年梯物理专线与VLESS/Hysteria 2', '品牌详情', '光年梯品牌详情页', '/brands/guangnianti/', '品牌详情页', '光年梯', ['光年梯怎么样'], '机场推荐专题', 'P0'],
  ['光年梯怎么样', '品牌实体词', '品牌查询', '评估光年梯Mihomo协议与独享专线', '品牌详情', '光年梯品牌详情页', '/brands/guangnianti/', '品牌详情页', '光年梯', ['光年梯套餐'], '品牌大全', 'P1'],
  ['光年梯套餐价格', '品牌实体词', '品牌查询', '核对月付¥18/110GB与限时年付参考', '品牌详情', '光年梯品牌详情页', '/brands/guangnianti/#plans', '品牌详情页', '光年梯', ['光年梯'], '品牌详情页', 'P1'],

  ['速界', '品牌实体词', '品牌查询', '了解速界SpeedWorld品牌档案', '品牌详情', '速界品牌详情页', '/brands/sujie/', '品牌详情页', '速界', ['速界机场', 'SpeedWorld'], '品牌大全与右侧速查', 'P1'],
  ['速界机场', '品牌实体词', '品牌查询', '查询速界IEPL企业专线与150GB-1200GB', '品牌详情', '速界品牌详情页', '/brands/sujie/', '品牌详情页', '速界', ['速界怎么样'], '机场推荐专题', 'P1'],
  ['速界怎么样', '品牌实体词', '品牌查询', '评估速界大流量月付方案', '品牌详情', '速界品牌详情页', '/brands/sujie/', '品牌详情页', '速界', ['速界'], '品牌大全', 'P2'],

  ['快狸', '品牌实体词', '品牌查询', '了解快狸KuaiLi品牌档案', '品牌详情', '快狸品牌详情页', '/brands/kuaili/', '品牌详情页', '快狸', ['快狸机场', 'KuaiLi'], '品牌大全与右侧速查', 'P1'],
  ['快狸机场', '品牌实体词', '品牌查询', '查询快狸BGP三网优化与¥15起步月付', '品牌详情', '快狸品牌详情页', '/brands/kuaili/', '品牌详情页', '快狸', ['快狸怎么样'], '机场推荐专题', 'P1'],
  ['快狸怎么样', '品牌实体词', '品牌查询', '评估快狸低门槛入门月付方案', '品牌详情', '快狸品牌详情页', '/brands/kuaili/', '品牌详情页', '快狸', ['快狸评测'], '品牌大全', 'P2'],

  ['可信云', '品牌实体词', '品牌查询', '了解可信云Kosing Cloud品牌档案', '品牌详情', '可信云品牌详情页', '/brands/kexinyun/', '品牌详情页', '可信云', ['可信云机场', 'Kosing Cloud'], '品牌大全与右侧速查', 'P1'],
  ['可信云机场', '品牌实体词', '品牌查询', '查询可信云IEPL专线与VLESS/Trojan', '品牌详情', '可信云品牌详情页', '/brands/kexinyun/', '品牌详情页', '可信云', ['可信云怎么样'], '机场推荐专题', 'P1'],
  ['可信云怎么样', '品牌实体词', '品牌查询', '评估可信云¥15/60GB月付与年付参考', '品牌详情', '可信云品牌详情页', '/brands/kexinyun/', '品牌详情页', '可信云', ['可信云'], '品牌大全', 'P2'],

  ['云界线', '品牌实体词', '品牌查询', '了解云界线YunJieXian品牌档案', '品牌详情', '云界线品牌详情页', '/brands/yunjiexian/', '品牌详情页', '云界线', ['云界线机场', 'YunJieXian'], '品牌大全与右侧速查', 'P1'],
  ['云界线机场', '品牌实体词', '品牌查询', '查询云界线IEPL基础专线与SS/Trojan', '品牌详情', '云界线品牌详情页', '/brands/yunjiexian/', '品牌详情页', '云界线', ['云界线怎么样'], '机场推荐专题', 'P1'],
  ['云界线怎么样', '品牌实体词', '品牌查询', '区分云界线月付原价与折后参考价', '品牌详情', '云界线品牌详情页', '/brands/yunjiexian/', '品牌详情页', '云界线', ['云界线'], '品牌大全', 'P2'],

  ['大佬云', '品牌实体词', '品牌查询', '了解大佬云DaLaoYun品牌档案', '品牌详情', '大佬云品牌详情页', '/brands/dalaoyun/', '品牌详情页', '大佬云', ['大佬云机场', 'DaLaoYun'], '品牌大全与右侧速查', 'P1'],
  ['大佬云机场', '品牌实体词', '品牌查询', '查询大佬云多线IEPL与180+节点', '品牌详情', '大佬云品牌详情页', '/brands/dalaoyun/', '品牌详情页', '大佬云', ['大佬云怎么样'], '机场推荐专题', 'P1'],
  ['大佬云怎么样', '品牌实体词', '品牌查询', '评估大佬云多地BGP入口与协议', '品牌详情', '大佬云品牌详情页', '/brands/dalaoyun/', '品牌详情页', '大佬云', ['大佬云评测'], '品牌大全', 'P2'],

  ['环球梯', '品牌实体词', '品牌查询', '了解环球梯HuanQiuTi品牌档案', '品牌详情', '环球梯品牌详情页', '/brands/huanqiuti/', '品牌详情页', '环球梯', ['环球梯机场', 'HuanQiuTi'], '品牌大全与右侧速查', 'P1'],
  ['环球梯机场', '品牌实体词', '品牌查询', '查询环球梯BGP中转+IEPL与100+节点', '品牌详情', '环球梯品牌详情页', '/brands/huanqiuti/', '品牌详情页', '环球梯', ['环球梯怎么样'], '机场推荐专题', 'P1'],
  ['环球梯怎么样', '品牌实体词', '品牌查询', '评估环球梯月付原价与折后参考价', '品牌详情', '环球梯品牌详情页', '/brands/huanqiuti/', '品牌详情页', '环球梯', ['环球梯'], '品牌大全', 'P2'],

  ['闪电鼠', '品牌实体词', '品牌查询', '了解闪电鼠ShanDianShu品牌档案', '品牌详情', '闪电鼠品牌详情页', '/brands/shandianshu/', '品牌详情页', '闪电鼠', ['闪电鼠机场', 'ShanDianShu'], '品牌大全与右侧速查', 'P1'],
  ['闪电鼠机场', '品牌实体词', '品牌查询', '查询闪电鼠IEPL双入口专线与110+节点', '品牌详情', '闪电鼠品牌详情页', '/brands/shandianshu/', '品牌详情页', '闪电鼠', ['闪电鼠怎么样'], '机场推荐专题', 'P1'],
  ['闪电鼠怎么样', '品牌实体词', '品牌查询', '评估闪电鼠双入口线路冗余特点', '品牌详情', '闪电鼠品牌详情页', '/brands/shandianshu/', '品牌详情页', '闪电鼠', ['闪电鼠'], '品牌大全', 'P2'],

  ['榴莲云', '品牌实体词', '品牌查询', '了解榴莲云LiuLianYun品牌档案', '品牌详情', '榴莲云品牌详情页', '/brands/liulianyun/', '品牌详情页', '榴莲云', ['榴莲云机场', 'LiuLianYun'], '品牌大全与右侧速查', 'P1'],
  ['榴莲云机场', '品牌实体词', '品牌查询', '查询榴莲云IPLC/IEPL组合专线与120+节点', '品牌详情', '榴莲云品牌详情页', '/brands/liulianyun/', '品牌详情页', '榴莲云', ['榴莲云怎么样'], '机场推荐专题', 'P1'],
  ['榴莲云怎么样', '品牌实体词', '品牌查询', '评估榴莲云月付原价与参考折后价', '品牌详情', '榴莲云品牌详情页', '/brands/liulianyun/', '品牌详情页', '榴莲云', ['榴莲云'], '品牌大全', 'P2'],

  ['神行加速', '品牌实体词', '品牌查询', '了解神行加速ShenXing品牌档案', '品牌详情', '神行加速品牌详情页', '/brands/shenxingjiasu/', '品牌详情页', '神行加速', ['神行加速机场', 'ShenXing'], '品牌大全与右侧速查', 'P1'],
  ['神行加速机场', '品牌实体词', '品牌查询', '查询神行加速IEPL智能选路与100+节点', '品牌详情', '神行加速品牌详情页', '/brands/shenxingjiasu/', '品牌详情页', '神行加速', ['神行加速怎么样'], '机场推荐专题', 'P1'],
  ['神行加速怎么样', '品牌实体词', '品牌查询', '评估神行加速省心选路与Clash兼容', '品牌详情', '神行加速品牌详情页', '/brands/shenxingjiasu/', '品牌详情页', '神行加速', ['神行加速'], '品牌大全', 'P2'],
];

export const KEYWORD_LEDGER: KeywordEntry[] = RAW_KEYWORDS.map(
  ([keyword, category, intent, userNeed, topic, targetPage, url, pageType, primaryKeyword, secondaryKeywords, internalLinkEntry, priority]) => ({
    keyword,
    category,
    intent,
    userNeed,
    topic,
    targetPage,
    url,
    pageType,
    primaryKeyword,
    secondaryKeywords,
    internalLinkEntry,
    status: pageType === '专题页' || pageType === '首页' || pageType === '品牌详情页' || pageType === 'FAQ页' ? '专题页已建' : '已上线',
    priority,
    searchVolume: '待核实',
  })
);

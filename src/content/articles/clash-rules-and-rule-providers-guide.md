---
title: "Clash规则配置入门：Rule分流语法、Rule-Providers与自定义直连代理"
description: "手把手教你理解Clash（Mihomo）分流规则核心语法，掌握DOMAIN、IP-CIDR、PROCESS-NAME等常用匹配类型，学会用rule-providers维护远程规则集并自定义直连与代理策略。"
category: "客户端教程"
articleType: "tutorial"
tags: ["Clash规则", "Rule-Providers", "分流配置", "Mihomo", "客户端教程"]
primaryKeyword: "Clash规则配置"
publishedAt: "2026-12-09"
updatedAt: "2026-12-09"
readingMinutes: 11
verificationStatus: "技术原理与步骤已核对"
sourceNote: "Clash梯子编辑部整理与开源协议文档核对"
directAnswer: "Clash的分流规则按从上到下的顺序逐条匹配，命中第一条后即停止。新手只需掌握DOMAIN-SUFFIX、DOMAIN-KEYWORD、IP-CIDR、GEOIP与MATCH五个基础指令，再结合rule-providers引用远程维护的规则集，就能实现国内直连、海外走代理、AI与流媒体定点分流，且无需手动维护上万行规则。"
featured: false
schemaType: "HowTo"
faqs:
  - q: "为什么我加了一条自定义直连规则，却完全没有生效？"
    a: "最常见的原因有两个：一是你把规则写在了MATCH规则之后或被上方更宽泛的规则提前命中；二是直接修改了机场订阅文件但没有通过客户端的“覆写/扩展配置”功能注入，导致订阅一更新就被覆盖。"
  - q: "IP-CIDR规则后面的no-resolve是什么意思？"
    a: "加上no-resolve后，如果当前请求本身是域名访问，Clash在匹配到这条IP规则时不会强行触发本地DNS解析，从而减少不必要的DNS查询和延迟；仅当请求直接是IP地址或此前已被解析时才匹配。"
  - q: "rule-providers和直接把几千条rules写进配置有什么区别？"
    a: "rule-providers将规则托管在独立的外部YAML或MRS文件中，支持定时自动更新，主配置文件简洁易读，也方便多个订阅复用同一套分流策略。"
  - q: "国内银行或公司内网网站打不开，该怎么快速放行？"
    a: "在客户端的覆写规则顶部添加一条DOMAIN-SUFFIX或IP-CIDR直连规则指向DIRECT，保存后重载内核并清理浏览器缓存即可。"
---

很多用户导入机场订阅后只知道切换“规则模式”和“全局模式”，一旦遇到某个国内网站误走代理变慢、某个 AI 服务需要固定走美国节点、或者公司内网打不开，就束手无策。其实 Clash（以及目前主流的 Mihomo 内核）的分流逻辑非常清晰，只要掌握几条核心语法，就能彻底掌控流量走向。如果你刚开始接触 Clash 客户端，也可以先浏览[Clash新手入门指南](/clash-guide/)。

## 第一步：理解Clash规则的匹配顺序

Clash 的 `rules` 遵循 **“自上而下，首次命中即结束”** 的原则：

1. 客户端收到一个网络请求（可能是域名，也可能是纯 IP）。
2. 从 `rules:` 列表的第 1 行开始逐条比对。
3. 只要命中某一条规则，立刻按照该规则指定的策略组（如 `DIRECT`、`REJECT`、`Proxy` 或 `OpenAI`）转发，**不再继续往下看**。
4. 如果前面所有规则都没命中，最后一定会落到兜底规则 `MATCH`。

因此，**越精确、越需要优先处理的自定义规则，必须放在越靠前的位置**；`GEOIP,CN,DIRECT` 和 `MATCH,Proxy` 这类兜底规则必须放在末尾。

## 第二步：掌握最常用的分流语法

日常配置中，90% 的场景只需要用到下面 7 种规则类型：

| 规则类型 | 含义与作用 | 常见示例 |
| --- | --- | --- |
| `DOMAIN` | 完整域名精确匹配 | `DOMAIN,api.openai.com,AI-Nodes` |
| `DOMAIN-SUFFIX` | 域名后缀匹配（含主域和所有子域） | `DOMAIN-SUFFIX,github.com,Proxy` |
| `DOMAIN-KEYWORD` | 域名包含关键词即匹配 | `DOMAIN-KEYWORD,google,Proxy` |
| `IP-CIDR` | IPv4 网段匹配，常配 `no-resolve` | `IP-CIDR,192.168.0.0/16,DIRECT,no-resolve` |
| `GEOIP` | 按 IP 归属国家/地区匹配 | `GEOIP,CN,DIRECT` |
| `PROCESS-NAME` | 按本机进程名分流（桌面/Android 可用） | `PROCESS-NAME,WeChat.exe,DIRECT` |
| `RULE-SET` | 引用 `rule-providers` 定义的远程规则集 | `RULE-SET,cn_domains,DIRECT` |
| `MATCH` | 兜底规则，必须放在最后一行 | `MATCH,Proxy` |

关于目标动作，Clash 内置了两个保留关键字：`DIRECT` 代表本地直连，`REJECT` 代表直接拦截（常用于屏蔽广告或追踪域名）；其余名称（如 `Proxy`、`US-Node`）则对应你在 `proxy-groups` 中定义的策略组名称。

## 第三步：使用Rule-Providers管理远程规则集

如果把国内外所有常用域名都手动写进 `rules`，配置文件很快就会膨胀到上万行，不仅难以维护，还极易出错。现代 Mihomo 客户端普遍推荐使用 **`rule-providers`**，通过外链自动拉取社区持续维护的规则集。

下面是一个结构干净、可直接参考的最小化配置片段（假设你已定义了 `Proxy` 和 `AI-Nodes` 两个策略组）：

```yaml
rule-providers:
  private_domain:
    type: http
    behavior: domain
    format: mrs
    interval: 86400
    path: ./ruleset/private_domain.mrs
    url: "https://example.com/rules/private.mrs"

  cn_domain:
    type: http
    behavior: domain
    format: mrs
    interval: 86400
    path: ./ruleset/cn_domain.mrs
    url: "https://example.com/rules/cn.mrs"

  ai_domain:
    type: http
    behavior: domain
    format: yaml
    interval: 86400
    path: ./ruleset/ai_domain.yaml
    url: "https://example.com/rules/ai.yaml"

rules:
  # 1. 自定义高优先级直连与代理
  - DOMAIN-SUFFIX,corp.internal,DIRECT
  - DOMAIN-SUFFIX,chatgpt.com,AI-Nodes
  - PROCESS-NAME,qbittorrent.exe,DIRECT

  # 2. 引用远程规则集
  - RULE-SET,private_domain,DIRECT
  - RULE-SET,ai_domain,AI-Nodes
  - RULE-SET,cn_domain,DIRECT

  # 3. 局域网与国内 IP 兜底
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - GEOIP,LAN,DIRECT,no-resolve
  - GEOIP,CN,DIRECT,no-resolve

  # 4. 最终兜底
  - MATCH,Proxy
```

说明几点关键细节：
- `behavior` 常见值为 `domain`（纯域名列表）、`ipcidr`（纯 IP 段列表）和 `classical`（混合完整语法）。
- Mihomo 内核原生支持二进制 `.mrs` 规则格式，内存占用和加载速度都明显优于传统大体积 `.yaml` 文件。
- `interval: 86400` 表示每 24 小时自动检查更新一次，避免规则过时。

## 第四步：不要直接改订阅文件，用“覆写”自定义规则

很多新手直接打开机场生成的 YAML 文件编辑，结果第二天点击“更新订阅”，自己辛辛苦苦加的规则全部消失。

正确的做法是在客户端使用 **覆写（Override / Merge / Script）** 功能，把自定义规则自动前置插入（`prepend-rules`）到订阅规则的顶部。例如在 Clash Verge Rev 的全局扩展覆写配置中，只需写这几行：

```yaml
prepend-rules:
  - DOMAIN-SUFFIX,company-oa.com,DIRECT
  - DOMAIN-SUFFIX,claude.ai,AI-Nodes
  - IP-CIDR,172.16.0.0/12,DIRECT,no-resolve
```

这样每次更新机场订阅时，客户端都会自动把你的私有规则插到最前面，既享受机场更新节点的便利，又永远保留个人分流习惯。如果你想了解不同桌面端和移动端客户端对覆写功能的支持差异，可以查看[Windows Clash客户端对比](/articles/windows-clash-clients-comparison/)与[Android安卓Clash客户端对比](/articles/android-clash-clients-comparison/)。

## 第五步：验证规则是否真正命中

规则写好后，不要凭感觉猜测，建议用客户端自带的 **“连接（Connections）”面板** 直接验证：

1. 重载配置或重启内核。
2. 在浏览器中刷新目标网站。
3. 打开客户端的“连接”日志页，搜索该网站域名。
4. 查看对应连接的 **规则（Rule）** 与 **链路（Chains）** 两列，确认是否命中了你预期的规则以及是否走到了正确的节点。

如果发现域名走对了策略，但网页依然打不开或提示地区受限，往往是浏览器缓存、QUIC 干扰或 DNS 污染导致，可以按照[常见故障排查中心](/fix/)逐步排查；如果还没有选好合适的客户端，可前往[客户端选型总览](/clients/)挑选。

## 常见问题解答

### 为什么我加了一条自定义直连规则，却完全没有生效？

最常见的原因有两个：一是你把规则写在了 `MATCH` 规则之后或被上方更宽泛的规则提前命中；二是直接修改了机场订阅文件但没有通过客户端的“覆写/扩展配置”功能注入，导致订阅一更新就被覆盖。

### IP-CIDR规则后面的no-resolve是什么意思？

加上 `no-resolve` 后，如果当前请求本身是域名访问，Clash 在匹配到这条 IP 规则时不会强行触发本地 DNS 解析，从而减少不必要的 DNS 查询和延迟；仅当请求直接是 IP 地址或此前已被解析时才匹配。

### rule-providers和直接把几千条rules写进配置有什么区别？

`rule-providers` 将规则托管在独立的外部 YAML 或 MRS 文件中，支持定时自动更新，主配置文件简洁易读，也方便多个订阅复用同一套分流策略。

### 国内银行或公司内网网站打不开，该怎么快速放行？

在客户端的覆写规则顶部添加一条 `DOMAIN-SUFFIX` 或 `IP-CIDR` 直连规则指向 `DIRECT`，保存后重载内核并清理浏览器缓存即可。

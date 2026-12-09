---
title: "Clash YAML配置文件入门：看懂proxies、proxy-groups与rules结构"
description: "零基础看懂Clash/Mihomo YAML配置文件的核心结构，详解基础参数、DNS、proxies节点定义、proxy-groups策略组与rules分流规则语法，附可直接复制使用的完整模板。"
category: "客户端教程"
articleType: "tutorial"
tags: ["Clash YAML", "配置文件", "proxies", "proxy-groups", "rules分流"]
primaryKeyword: "Clash YAML配置文件"
publishedAt: "2026-12-08"
updatedAt: "2026-12-08"
readingMinutes: 10
verificationStatus: "步骤已按主流版本核对"
sourceNote: "Clash梯子编辑部实操整理与客户端开源文档核对"
directAnswer: "Clash/Mihomo的YAML配置文件本质上是纯文本路由清单，核心由四大模块组成：顶部全局参数（端口、模式、DNS）、proxies（具体节点服务器信息）、proxy-groups（手动/自动测速等策略分组）以及rules（从上到下逐条匹配的分流规则）。掌握缩进规范与三大核心区块，即可自由定制分流或排查配置报错。"
featured: false
schemaType: "HowTo"
faqs:
  - q: "编辑YAML配置文件时最容易犯的语法错误是什么？"
    a: "最常见的是缩进错误（YAML严格要求使用英文空格缩进，通常为2个空格，严禁使用Tab制表符）以及冒号后面漏掉空格（正确写法是key: value，而非key:value）。另外，包含特殊字符的节点名建议用英文双引号包裹。"
  - q: "rules里的规则顺序有讲究吗？"
    a: "非常有讲究。Mihomo内核严格按照「从上到下、命中即停」的原则匹配规则。因此，精确域名规则（DOMAIN / DOMAIN-SUFFIX）和屏蔽规则应放在最上方，地区IP规则（GEOIP,CN）放在中后段，兜底规则（MATCH）必须放在最后一行。"
  - q: "我想修改订阅里的某条规则，应该直接改下载下来的YAML文件吗？"
    a: "不建议直接修改远程订阅的YAML正文，因为下次更新订阅时所有改动都会被覆盖。正确做法是在Clash Verge Rev、FlClash或Clash Mi中使用「覆写配置（Merge / Overwrite）」功能追加前置规则。"
  - q: "proxy-groups里的select、url-test和fallback有什么区别？"
    a: "select是手动选择分组；url-test会定时测速并自动切换到延迟最低的节点；fallback（故障转移）则按列表顺序优先使用第一个可用节点，只有当第一个节点断线时才自动切到下一个，适合固定地区IP场景。"
---

无论你使用的是 [Clash Verge Rev](/articles/windows-11-clash-verge-rev-install/)、[FlClash](/articles/flclash-install-and-usage/) 还是 [Clash Mi](/articles/clash-mi-usage-guide/)，当你导入一条订阅链接时，客户端本质上都是从服务器下载了一份 **`.yaml` 格式的纯文本配置文件**，再交给底层的 [Mihomo 内核](/articles/what-is-mihomo-core/) 解析执行。

很多用户在遇到「YAML 解析报错」「某个网站分流不对」「想加一条自定义直连规则」时完全无从下手。本文用最通俗的结构拆解，带你在 10 分钟内彻底读懂 Clash YAML 配置文件，并附上一份干净、可直接复用的完整模板。

## 一、YAML 配置文件的四大核心模块

一份标准的 Mihomo / Clash 配置文件，自上而下通常包含以下四个区块：

| 模块名称 | 核心作用 | 是否必填 |
| :--- | :--- | :--- |
| **基础与 DNS 参数** | 定义本地代理端口（如 `mixed-port`）、运行模式（`mode`）、日志级别及 `dns` 解析策略 | 建议填写（缺省走内核默认） |
| **`proxies`（代理节点）** | 存放每一条代理服务器的地址、端口、协议类型与加密参数 | 必填（或通过 `proxy-providers` 外部引入） |
| **`proxy-groups`（策略组）** | 将零散节点打包成「手动选择」「自动测速」「AI 专用」等逻辑分组 | 必填 |
| **`rules`（分流规则）** | 决定每个域名或 IP 到底走 `DIRECT`（直连）、`REJECT`（拦截）还是某个策略组 | 必填 |

> **YAML 语法铁律**：
> 1. **只能用空格缩进，不能用 Tab 键**（推荐使用 2 个英文空格对齐层级）。
> 2. **英文冒号 `:` 和短横线 `-` 后面必须跟一个空格**（例如 `port: 443`、`- DIRECT`）。
> 3. `#` 开头的内容为注释，内核会自动忽略。

## 二、逐块拆解：看懂每一行在做什么

### 1. `proxies`：节点定义区

`proxies` 下方的每一个 `-` 代表一条独立节点。现代 Mihomo 内核支持 Shadowsocks、VLESS、VMess、Trojan、Hysteria2 等多种协议，核心字段通常包括 `name`（节点名称，不能重复）、`type`（协议类型）、`server`（域名或 IP）与 `port`（端口）。

### 2. `proxy-groups`：策略组调度区

光有节点还不够，策略组负责把节点组织起来，并在客户端「代理」页显示为一个个可交互的卡片。常用的四种策略组类型如下：

| `type` 类型 | 中文含义 | 调度逻辑 | 典型用途 |
| :--- | :--- | :--- | :--- |
| `select` | 手动选择 | 由用户手动点击指定具体节点或嵌套子策略组 | 主出口（如 `Proxy`）、流媒体/AI 独立分组 |
| `url-test` | 自动测速 | 定期向 `url` 发起测试，自动切换到延迟最低的节点 | 日常自动择优（`Auto`） |
| `fallback` | 故障转移 | 固定使用列表第一个节点，仅在其不可用时顺延切换下一个 | 需要尽量保持出口 IP 稳定的业务 |
| `load-balance` | 负载均衡 | 将并发请求分散到多个节点同时转发 | 多线下载、爬虫（注意：部分网站会因 IP 跳变触发风控） |

### 3. `rules`：分流规则匹配区

`rules` 严格遵循 **「自上而下、先命中先执行」** 的原则。常见规则语法格式为 `类型,匹配值,目标策略组[,可选参数]`：

| 规则类型 | 含义 | 示例写法 |
| :--- | :--- | :--- |
| `DOMAIN` | 完整域名精确匹配 | `DOMAIN,api.example.com,Proxy` |
| `DOMAIN-SUFFIX` | 域名后缀匹配（含主域及所有子域） | `DOMAIN-SUFFIX,openai.com,AI-Service` |
| `DOMAIN-KEYWORD` | 域名关键词模糊匹配 | `DOMAIN-KEYWORD,github,Proxy` |
| `IP-CIDR` | IPv4 网段匹配（常加 `no-resolve` 避免触发 DNS） | `IP-CIDR,192.168.0.0/16,DIRECT,no-resolve` |
| `GEOIP` | 按 IP 归属国家/地区匹配 | `GEOIP,CN,DIRECT` |
| `GEOSITE` | 按 Mihomo 内置域名集合匹配 | `GEOSITE,cn,DIRECT` |
| `MATCH` | 最终兜底规则（必须位于列表最末行） | `MATCH,Proxy` |

## 三、完整可复制的 Mihomo / Clash YAML 入门模板

下面是一份结构干净、已按 Mihomo 规范校验的最小可用 YAML 配置示例。你可以将其保存为 `demo-config.yaml`，替换 `proxies` 中的占位服务器信息后，通过 [本地 YAML 加载方式](/articles/clash-verge-rev-subscription-import/) 导入客户端测试：

```yaml
# =========================
# 1. 基础运行参数
# =========================
mixed-port: 7897
allow-lan: false
bind-address: "*"
mode: rule
log-level: info
ipv6: false

# =========================
# 2. DNS 防污染配置（TUN 模式必备）
# =========================
dns:
  enable: true
  ipv6: false
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "time.*.com"
    - "ntp.*.com"
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  nameserver:
    - https://doh.pub/dns-query
    - https://dns.alidns.com/dns-query

# =========================
# 3. 节点列表（请替换为真实节点参数）
# =========================
proxies:
  - name: "HK-Example-01"
    type: vless
    server: hk.example.com
    port: 443
    uuid: 00000000-0000-0000-0000-000000000000
    network: ws
    tls: true
    udp: true
    servername: hk.example.com
    ws-opts:
      path: /ws
      headers:
        Host: hk.example.com

  - name: "US-Example-02"
    type: trojan
    server: us.example.com
    port: 443
    password: "example-password-placeholder"
    sni: us.example.com
    udp: true

# =========================
# 4. 策略组定义
# =========================
proxy-groups:
  - name: "Proxy"
    type: select
    proxies:
      - "Auto"
      - "HK-Example-01"
      - "US-Example-02"
      - DIRECT

  - name: "Auto"
    type: url-test
    url: "https://www.gstatic.com/generate_204"
    interval: 300
    tolerance: 50
    proxies:
      - "HK-Example-01"
      - "US-Example-02"

  - name: "AI-Service"
    type: select
    proxies:
      - "US-Example-02"
      - "Proxy"

# =========================
# 5. 分流规则（从上到下依次匹配）
# =========================
rules:
  # 局域网与保留地址直连
  - IP-CIDR,127.0.0.0/8,DIRECT,no-resolve
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  - IP-CIDR,172.16.0.0/12,DIRECT,no-resolve
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve

  # 自定义业务定向分流
  - DOMAIN-SUFFIX,openai.com,AI-Service
  - DOMAIN-SUFFIX,chatgpt.com,AI-Service
  - DOMAIN-SUFFIX,claude.ai,AI-Service

  # 常见国内服务直连
  - DOMAIN-SUFFIX,cn,DIRECT
  - GEOIP,CN,DIRECT

  # 未命中任何规则的兜底出口
  - MATCH,Proxy
```

## 四、新手改配置时的 3 条实用建议

1. **优先使用客户端「覆写（Merge）」而非直接改订阅原文**：如果你使用的是远程订阅（例如 `https://example.com/sub`），参考 [更新订阅与防覆盖教程](/articles/clash-verge-rev-update-subscription/) 通过 `prepend-rules` 插入自定义规则，能避免下次刷新订阅时修改丢失。
2. **善用 `no-resolve` 减少不必要的 DNS 解析**：在 `IP-CIDR` 规则末尾加上 `,no-resolve`，可以防止内核为了判断 IP 网段而提前在本地解析海外域名，从而降低延迟并减少 DNS 泄漏。
3. **保存前先做语法校验**：修改完 YAML 后，如果导入时报错 `yaml: line XX: could not find expected ':'`，直接定位到提示行号及其上一行，检查是否误用了中文冒号、缺少空格或混入了 Tab 缩进。

掌握了 YAML 的核心骨架后，无论是排查 [代理模式分流异常](/articles/clash-verge-rev-proxy-modes/)、调试 [TUN 模式 DNS](/articles/clash-verge-rev-tun-mode/)，还是去 [故障排错专区](/fix/) 定位问题，你都能一眼看清本质。更多系统化教程可前往 [Clash 完整入门指南](/clash-guide/) 查看。

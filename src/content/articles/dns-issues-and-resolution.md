---
title: "DNS异常与网络解析问题：Fake-IP、DNS污染与防泄漏配置指南"
description: "节点正常却打不开特定网站、国内CDN变慢或触发DNS泄漏检测？本文深入浅出讲透Clash中的DNS污染原理、Fake-IP与Redir-Host区别，并提供可直接复用的Mihomo防泄漏DNS配置模板。"
category: "网络指南"
articleType: "network"
tags: ["DNS污染", "Fake-IP", "DNS防泄漏", "Mihomo配置", "网络解析"]
primaryKeyword: "DNS异常与网络解析"
publishedAt: "2026-12-08"
updatedAt: "2026-12-08"
readingMinutes: 8
verificationStatus: "排查流程已核对"
sourceNote: "Clash梯子编辑部常见排障案例与网络原理整理"
directAnswer: "代理环境下的DNS异常主要表现为域名解析被污染、国内网站绕路变慢以及境外服务检测到本地DNS泄漏。解决核心在于在Mihomo中合理分离国内解析（nameserver）与代理侧解析（proxy-server-nameserver/远程解析），配合Fake-IP模式与fake-ip-filter白名单，同时关闭浏览器冲突的安全DNS设置。"
featured: false
schemaType: "Article"
faqs:
  - q: "Fake-IP模式下，为什么ping一个域名看到的IP总是 198.18.x.x？"
    a: "这是完全正常的现象。198.18.0.0/15 是RFC保留的基准测试网段，Clash/Mihomo在Fake-IP模式下会瞬间返回一个假IP给操作系统，把域名与假IP的映射关系保存在内存中，等流量真正到达内核时再根据真实域名执行分流，从而大幅降低解析延迟并杜绝本地DNS污染。"
  - q: "什么是DNS泄漏（DNS Leak），它有什么实际影响？"
    a: "DNS泄漏是指虽然你的网页流量走了境外代理节点，但域名解析请求却偷偷通过本地宽带运营商的DNS服务器发了出去。它不仅容易导致解析到被污染的错误IP，还会让部分流媒体或AI服务识别出异常，影响访问稳定性。"
  - q: "开启Fake-IP后，为什么微信语音、联机游戏或局域网设备连不上？"
    a: "部分对真实IP有强依赖的协议（如STUN/NTP、部分游戏反作弊、局域网mDNS、校园网认证域名）无法正常工作在虚拟的198.18.x.x地址上。将这些域名加入配置中的 fake-ip-filter 列表，让它们返回真实IP即可解决。"
  - q: "DNS配置里的 default-nameserver 和 nameserver 有什么区别？"
    a: "default-nameserver 必须是纯IP地址（如 223.5.5.5），它的唯一作用是去解析 nameserver 中那些加密DNS的域名（例如 doh.pub 或 dns.alidns.com）以及代理节点的域名；而 nameserver 才是负责日常网页域名解析的主力DNS。"
---

在代理排障中，有一类问题极其隐蔽：**节点测速正常、延迟很低，但打开某些网站时要么白屏转圈、要么提示证书错误，或者访问国内视频/网盘突然慢如蜗牛。** 这类看似玄学的现象，十有八九都指向同一个底层环节——**DNS 解析异常**。

本文将用通俗的结构拆解 DNS 污染、Fake-IP 机制与 DNS 防泄漏原理，并给出一份经过验证的 Mihomo 通用 DNS 配置模板。

## 常见 DNS 异常现象对照表

| 实际网络现象 | 背后 DNS 根因 | 优化方向 |
| :--- | :--- | :--- |
| 境外网站偶尔打不开，或提示 `SSL_ERROR` / 证书不匹配 | 本地明文 UDP 53 端口遭遇 DNS 污染，返回了错误 IP | 启用 Fake-IP + 加密 DNS（DoH/DoT） |
| 访问淘宝、B站、国内网盘速度大幅下降 | 国内域名被发给了境外 DNS 解析，分配到了海外 CDN 节点 | 区分 `nameserver-policy`，国内域名走国内 DNS |
| 节点明明通畅，但全部显示 `Timeout` 或 `no such host` | `default-nameserver` 填了境外不通的 IP，节点域名解析失败 | 将 `default-nameserver` 设为 `223.5.5.5` / `119.29.29.29` |
| 检测工具（如 browserleaks）显示存在本地运营商 DNS | 系统或浏览器开启了独立 DoH，绕过了 Clash 内置 DNS | 关闭浏览器自带 DoH，TUN 模式启用 `dns-hijack` |
| 开启 TUN + Fake-IP 后，部分游戏、NTP校时或局域网失联 | 特定服务不支持 `198.18.x.x` 虚拟映射地址 | 完善 `fake-ip-filter` 跳过列表 |

## 理解两个核心概念：DNS 污染与 Fake-IP

### 1. 为什么传统解析会“污染”与“绕路”？

普通的 DNS 查询通过明文 UDP 53 端口传输，极易在中间链路被篡改，返回一个根本打不开的假地址，这就是 **DNS 污染**。
如果为了防污染，直接把所有域名统统交给 Google（`8.8.8.8`）或 Cloudflare（`1.1.1.1`）解析，又会引发新问题：境外 DNS 看不到你在国内的真实宽带归属，会把你访问国内大型网站的请求分配到新加坡或美国的边缘 CDN，导致国内网速暴跌。

### 2. Fake-IP 与 Redir-Host 的本质区别

在 Clash / Mihomo 中，增强 DNS 模式分为两种：

- **Redir-Host 模式**：收到域名查询后，先真正向上游 DNS 发起查询拿到真实 IP，再把真实 IP 返给系统；之后内核再根据反查到的域名匹配规则。优点是终端看到的是真实 IP，缺点是每次请求前都多了一次解析等待，且在复杂环境下更容易发生本地 DNS 泄漏。
- **Fake-IP 模式（现代推荐默认）**：收到域名查询时，内核根本不等待上游返回，**直接毫秒级返回一个 `198.18.x.x` 的保留地址**，并在内存中记住“这个假 IP = 某域名”。等流量进入内核后：
  - 若命中 `DIRECT`（直连规则），内核再用国内 DNS 解析真实 IP 直连；
  - 若命中 `PROXY`（代理规则），内核直接把**域名本身**发给远端代理节点，由远端服务器在境外完成解析（Remote DNS）。

这样既实现了“国内域名走国内最优 CDN”，又彻底避免了境外域名在本地解析导致的污染与泄漏。

## 一份可直接复用的 Mihomo 防泄漏 DNS 配置模板

在 Clash Verge Rev、Mihomo Party 等客户端中，你可以将以下配置写入**全局扩展覆写（Merge）**中（请确保你的客户端已更新至支持 Mihomo 内核的版本，可前往[客户端中心](/clients/)查看）：

```yaml
dns:
  enable: true
  listen: 0.0.0.0:1053
  ipv6: false
  respect-rules: true
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "localhost.ptlogin2.qq.com"
    - "+.stun.*.*"
    - "+.stun.*.*.*"
    - "time.*.com"
    - "ntp.*.com"
    - "*.msftconnecttest.com"
    - "*.msftncsi.com"
  # 仅用于解析下方加密DNS域名
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  # 专门用于解析节点服务器自身的域名，确保节点能连上
  proxy-server-nameserver:
    - https://doh.pub/dns-query
    - https://dns.alidns.com/dns-query
  # 默认解析器（配合 respect-rules 与分流策略）
  nameserver:
    - https://dns.cloudflare.com/dns-query
    - https://dns.google/dns-query
  # 强制国内域名走国内加密DNS，保证CDN速度
  nameserver-policy:
    "geosite:cn,private":
      - https://doh.pub/dns-query
      - https://dns.alidns.com/dns-query
```

### 关键字段拆解

- **`proxy-server-nameserver`**：非常关键！当你的代理节点是以域名形式配置时，必须用国内可直连的加密 DNS 解析节点地址，否则会出现“鸡生蛋”死锁（节点连不上因为解析不了节点域名）。
- **`respect-rules: true`**：让 DNS 解析器遵循你的分流规则，保证直连流量用国内 DNS，代理流量不走本地解析。
- **`fake-ip-filter`**：把系统联网检测域名（`msftconnecttest.com`，否则 Windows 右下角会显示无网络小地球图标）、局域网、QQ登录与 NTP 时间同步域名排除在 Fake-IP 之外。

## 排查 DNS 泄漏与配置验证方法

配置生效后，你可以按以下 3 步验证是否彻底解决了 DNS 异常：

1. **检查浏览器安全 DNS 开关**：在 Chrome / Edge 设置中搜索“安全 DNS（Secure DNS）”。如果你使用 **TUN 模式**，建议关闭浏览器自带的 DoH，避免浏览器自己发加密 DNS 包绕过 Clash 的分流与劫持。
2. **命令行测试解析结果**：在 Windows PowerShell 中执行 `nslookup google.com`，在开启 TUN + Fake-IP 时，正常应返回 `198.18.x.x` 网段地址。
3. **在线防泄漏自检**：访问 `browserleaks.com/dns` 或 `ipleak.net`，观察列表中出现的 DNS 服务器归属地。如果列表里**只出现代理节点所在国家/地区或 Cloudflare/Google 境外解析节点**，且没有出现本地国内宽带运营商名称，说明防泄漏配置已完全生效。

## 延伸阅读

- 如果你在配置完 DNS 后发现 TUN 虚拟网卡无法接管流量，请继续查阅[TUN虚拟网卡无法工作排查指南](/articles/tun-virtual-nic-not-working/)；
- 如果 DNS 正常但 Google 依然显示错误的地区定位，可阅读[Google显示IP地区不正确修正步骤](/articles/google-wrong-ip-region-fix/)；
- 更多网络底层机制与排障文档，欢迎浏览[网络原理指南](/network/)与[故障排查中心](/fix/)。

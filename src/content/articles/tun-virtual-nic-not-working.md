---
title: "TUN虚拟网卡无法工作怎么办：服务模式权限、Wintun驱动与防火墙排查"
description: "Clash开启TUN模式后开关弹回、虚拟网卡未创建或全机断网？本文深入排查服务模式权限、Wintun驱动安装、安全软件拦截、DNS Fake-IP配置与路由表冲突。"
category: "故障课堂"
articleType: "troubleshooting"
tags: ["TUN模式", "虚拟网卡", "Wintun", "服务模式", "Clash排查"]
primaryKeyword: "TUN虚拟网卡无法工作"
publishedAt: "2026-12-08"
updatedAt: "2026-12-08"
readingMinutes: 8
verificationStatus: "排查流程已核对"
sourceNote: "Clash梯子编辑部常见排障案例与网络原理整理"
directAnswer: "Clash的TUN虚拟网卡模式无法工作，九成原因是权限不足（未安装服务模式或未以管理员身份运行）、Wintun驱动被杀毒软件拦截，或配置文件中未启用DNS模块导致虚拟网卡无解析能力。排查时应先确认服务模式为绿色已运行状态，再检查设备管理器虚拟网卡、防火墙放行及配置文件中的dns与tun区块。"
featured: false
schemaType: "HowTo"
faqs:
  - q: "为什么点击开启TUN模式后，开关会自动弹回关闭？"
    a: "创建虚拟网卡并修改系统路由表需要最高系统权限。开关自动弹回通常意味着当前未安装或未启动“服务模式（Service Mode）”，且客户端也未以管理员身份运行；另外，如果核心配置中 dns.enable 为 false，部分客户端也会拒绝开启TUN。"
  - q: "开启TUN模式后电脑直接断网，关闭就恢复，是怎么回事？"
    a: "最常见的原因是配置文件没有正确配置 DNS（特别是 default-nameserver 与 fake-ip），或者开启了“严格路由（strict-route）”并与本地双网卡/WSL/Docker/其他VPN产生路由冲突。检查DNS配置并尝试将堆栈（stack）从 system 切换为 mixed 或 gvisor 通常可解决。"
  - q: "TUN模式和系统代理可以同时开启吗？"
    a: "技术上可以同时开启，但不推荐长期混用。TUN模式已经能在三层网络接管包括浏览器在内的绝大部分流量，同时开启系统代理有时会引发环路或让部分应用重复转发，建议正常使用TUN时关闭系统代理。"
  - q: "macOS开启TUN模式需要安装Wintun驱动吗？"
    a: "不需要。Wintun是Windows专用驱动。macOS原生支持utun虚拟接口，但同样需要授权客户端的辅助工具（Helper/Service）或输入管理员密码以获取root权限来修改系统路由。"
---

当你需要让终端命令行、游戏客户端、桌面版 AI 工具或者不支持代理设置的软件走分流时，**TUN 虚拟网卡模式**是最彻底的解决方案。但相比普通的[系统代理](/articles/clash-system-proxy-cannot-connect/)，TUN 模式涉及操作系统底层驱动、管理员权限、路由表接管与 DNS 劫持，一旦某个环节出错，就会出现“开关打不开”“网卡没创建”甚至“一开就全机断网”的情况。

本文提供一套完整的 TUN 模式故障排查流程，覆盖 Windows 与 macOS 的常见坑点。

## TUN模式常见故障与根因对照

| 故障表现 | 核心原因 | 优先排查步骤 |
| :--- | :--- | :--- |
| 点击 TUN 开关无反应，或几秒后自动弹回 | 未安装服务模式、权限不足、安全软件拦截服务安装 | 第1、2步 |
| TUN 显示已开启，但网络连接里看不到虚拟网卡 | Wintun 驱动缺失、被杀毒软件误删或系统版本过旧 | 第2步 |
| 开启 TUN 后整机断网（国内外都打不开） | `dns.enable` 未开启、`default-nameserver` 失效、路由环路 | 第3、4步 |
| 浏览器正常，但 WSL2 / Docker / 局域网设备失联 | 严格路由（`strict-route`）冲突或未放行局域网段 | 第5步 |
| 偶尔断流、网速明显低于系统代理模式 | TUN 协议栈（`stack`）兼容性不佳、MTU 设置问题 | 第4步 |

## 6步彻底修复TUN虚拟网卡故障

### 第1步：正确安装并启动“服务模式（Service Mode）”

在 Windows 和 macOS 上，普通用户权限无法创建虚拟网卡，也无权写入全局路由表。现代 Mihomo 客户端（Clash Verge Rev、Mihomo Party 等）均通过后台系统服务来提权。

1. 打开客户端“设置”，找到 **服务模式（Service Mode）**，点击“安装（Install）”。
2. 弹出系统 UAC（用户账户控制）或密码授权框时，必须点击允许。安装完成后状态图标应变为**绿色/已激活**。
3. 如果服务模式安装失败，可先尝试**右键客户端图标 -> 以管理员身份运行**，临时验证 TUN 能否正常开启。如果以管理员运行就能用，说明是后台服务被安全软件拦截了。
4. 在 Windows PowerShell 中可以检查客户端服务是否真的在运行：

```powershell
# 查看系统中与 clash 或 mihomo 相关的后台服务状态
Get-Service | Where-Object { $_.Name -match "clash|verge|mihomo|flclash" }
```

### 第2步：排查 Wintun 驱动与杀毒软件拦截（Windows重点）

Windows 下的 TUN 模式高度依赖 `wintun.dll` 驱动组件。部分国产安全软件（360、火绒、腾讯电脑管家）或 Windows Defender 可能会静默隔离 `wintun.dll` 或拦截虚拟网卡创建行为。

1. 打开安全软件的**隔离区/拦截日志**，检查是否有 `wintun.dll`、`mihomo.exe` 或 `clash-verge-service.exe` 被误报拦截，若有则立即恢复并加入白名单。
2. 开启 TUN 后，按 `Win + X` 打开**设备管理器 -> 网络适配器**，确认是否存在类似 `Mihomo`、`Meta`、`Clash` 或 `Wintun Userspace Tunnel` 的虚拟网卡。
3. 如果网卡带黄色感叹号，通常是旧版残留驱动冲突：右键卸载该设备（勾选删除驱动程序），重启电脑后重新以管理员身份启动 Clash 让其自动重建。
4. 在 PowerShell 中也可以直接查看虚拟网卡是否获得 IP（通常为 `198.18.0.1`）：

```powershell
Get-NetAdapter | Where-Object { $_.InterfaceDescription -match "Wintun|Meta|Clash|Mihomo" }
```

### 第3步：确保配置文件启用了 DNS 与 Fake-IP

**这是“开启 TUN 后全机断网”的头号原因。** 在 TUN 模式下，系统接管的是 IP 数据包，内核必须借助内置 DNS（尤其是 `fake-ip` 模式）将域名还原出来，才能执行域名分流规则。如果配置里 `dns.enable: false`，开启 TUN 后极易出现解析黑洞。

请确保你的订阅覆写或全局扩展配置中包含类似如下的 `dns` 与 `tun` 关键配置：

```yaml
dns:
  enable: true
  ipv6: false
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  nameserver:
    - https://doh.pub/dns-query
    - https://dns.alidns.com/dns-query

tun:
  enable: true
  stack: mixed
  auto-route: true
  auto-detect-interface: true
  dns-hijack:
    - any:53
    - tcp://any:53
```

关于 Fake-IP 与 Redir-Host 的差异及防泄漏细节，建议延伸阅读[DNS异常与网络解析指南](/articles/dns-issues-and-resolution/)。

### 第4步：切换 TUN 协议栈（Stack）解决兼容性与断流

Mihomo 内核支持三种 TUN 协议栈：`system`、`gvisor` 和 `mixed`。不同系统环境和杀毒软件驱动对协议栈的兼容性差异很大：

- **`mixed`（推荐首选）**：TCP 走 `system` 栈保证吞吐性能，UDP 走 `gvisor` 栈保证兼容性，兼顾速度与稳定。
- **`gvisor`（最强兼容）**：如果 `system` 或 `mixed` 出现开机蓝屏、莫名断流、部分软件打不开，切换为 `gvisor` 往往立竿见影，代价是高带宽下 CPU 占用略高。
- **`system`（高性能）**：吞吐最高，但在部分装有复杂防火墙或虚拟网卡较多的 Windows 机器上容易丢包。

### 第5步：排查多网卡冲突、WSL2、Docker 与第三方VPN

TUN 模式通过写入默认路由（`auto-route: true`）接管全局流量。如果电脑上同时运行了以下组件，极易发生路由抢占：

- **第三方 VPN / 游戏加速器**：如 WireGuard、Tailscale、ZeroTier、EasyConnect、UU 加速器。**排查时请务必彻底退出这些工具**，不要让两张虚拟网卡互相抢夺默认网关。
- **双网卡环境**：如果电脑同时插着网线又连着 Wi-Fi，建议关闭不用的那张网卡，避免 `auto-detect-interface` 选错出口网卡。
- **WSL2 / 局域网访问异常**：开启 `strict-route: true` 时，可能会阻断本机与 WSL2 或局域网 NAS 的通信。若遇到此类问题，先在客户端 TUN 设置中**关闭“严格路由（Strict Route）”**，并将局域网网段加入排除路由或 `fake-ip-filter`。

### 第6步：检查 Windows 防火墙入站与出站策略

开启 TUN 后，系统会把新创建的虚拟网卡识别为**“公用网络（Public Network）”**，Windows Defender 防火墙会对公用网络应用更严格的拦截规则，导致本地进程流量无法进入或流出虚拟网卡。

1. 检查 Windows 防火墙设置，确保 Clash 内核进程在“专用”和“公用”网络下均被勾选允许通过。
2. 排查期间可临时关闭防火墙测试 10 秒钟：如果一关防火墙 TUN 立刻畅通，即可 100% 确认为防火墙规则拦截，随后为内核程序添加专门放行规则并重新开启防火墙即可。

## 总结

TUN 模式的排障口诀非常清晰：**一查服务权限，二查 Wintun 驱动，三查 DNS 配置，四切协议栈，五排第三方虚拟网卡冲突**。如果你在排查完 TUN 后仍发现节点本身全部超时，请转向[Clash节点超时7步排查法](/articles/clash-node-timeout-fix/)，或前往[客户端中心](/clients/)升级至最新的 Mihomo 内核客户端。

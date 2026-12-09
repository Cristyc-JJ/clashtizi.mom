---
title: "代理协议全面对比：Shadowsocks、V2Ray、Trojan、VLESS与Hysteria 2区别"
description: "系统对比Shadowsocks、VMess（V2Ray）、Trojan、VLESS（Reality）与Hysteria 2五大主流代理协议的底层传输机制、速度开销、隐蔽性、抗丢包能力与客户端兼容情况。"
category: "网络指南"
articleType: "network"
tags: ["代理协议", "Shadowsocks", "VLESS", "Trojan", "Hysteria2"]
primaryKeyword: "代理协议对比"
publishedAt: "2026-12-09"
updatedAt: "2026-12-09"
readingMinutes: 10
verificationStatus: "技术原理与步骤已核对"
sourceNote: "Clash梯子编辑部整理与开源协议文档核对"
directAnswer: "目前最主流的五大代理协议各有侧重：Shadowsocks轻量省资源，常用于专线/中转机场；Trojan伪装成标准HTTPS流量，稳定性好；VMess功能全但加密开销略高；VLESS配合Reality免证书且隐蔽性与性能兼具；Hysteria 2基于QUIC/UDP，专攻高丢包弱网提速。日常使用优先看机场支持与内核兼容性。"
featured: false
schemaType: "Article"
faqs:
  - q: "机场订阅里同时有Shadowsocks、Trojan和Hysteria 2，日常应该优先选哪个？"
    a: "如果线路本身是IPLC专线或优质BGP中转，Shadowsocks（尤其是SS-2022）和Trojan往往最稳、省电且延迟低；如果处于高丢包宽带或海外直连环境，可以优先尝试VLESS Reality或Hysteria 2。"
  - q: "V2Ray和VMess、VLESS是什么关系？"
    a: "V2Ray最初是一个开源代理平台名称，其原生核心协议叫VMess；后来社区衍生出Xray项目，并推出了更轻量的VLESS协议。现在很多人仍习惯把VMess和VLESS统称为V2Ray系协议。"
  - q: "Hysteria 2速度很快，为什么不是所有机场都全面普及？"
    a: "Hysteria 2基于UDP传输，部分地区运营商会针对大流量UDP实施限速（UDP QoS），导致某些宽带环境下反而比TCP协议更慢或断流。因此它更适合作为补充协议，而非唯一协议。"
  - q: "旧版Clash内核支持VLESS Reality和Hysteria 2吗？"
    a: "原版已停止维护的Clash内核不支持VLESS Reality和Hysteria 2。建议升级到基于Mihomo（Clash Meta）内核的现代客户端，如Clash Verge Rev、FlClash或Clash Mi。"
---

在导入机场订阅或研究自建节点时，你会经常看到 `ss`、`vmess`、`trojan`、`vless`、`hysteria2` 等协议标识。很多新手容易陷入“协议越新就一定越快”的误区，其实**协议决定的是封装与传输效率，线路决定的是物理上限**。想同时了解底层线路知识，可以配合阅读我们的[网络知识百科总览](/wiki/)以及[IPLC专线原理解析](/articles/iplc-private-line-wiki/)。

## 五大主流代理协议核心对比

为了方便横向参考，先用一张表总览目前最常见的五种代理协议：

| 对比维度 | Shadowsocks (AEAD / 2022) | VMess (V2Ray) | Trojan | VLESS (+ Reality) | Hysteria 2 |
| --- | --- | --- | --- | --- | --- |
| 底层传输 | TCP / UDP | TCP / WS / gRPC 等 | TCP + TLS | TCP / gRPC + TLS / Reality | QUIC (基于 UDP) |
| 性能与CPU开销 | 极低，非常省电 | 中等（双重加密较重） | 较低 | 极低（无多余协议层加密） | 中等（UDP 发包较活跃） |
| 流量特征与隐蔽性 | 依赖中转/专线或 SS-2022 | 中等，常搭配 WS+TLS | 高，标准 HTTPS/TLS 特征 | 极高，Reality 模拟真实大站 TLS | 伪装为 HTTP/3 QUIC 流量 |
| 弱网抗丢包能力 | 一般（受 TCP 拥塞限制） | 一般 | 一般 | 较好（配合合理传输层） | 极强（定制拥塞控制算法） |
| 机场常见程度 | 极高（中转/专线主力） | 中等（老牌机场常见） | 高（主流中高端机场） | 越来越高（自建与新机场） | 中等（常作直连/提速节点） |
| Mihomo 内核支持 | 完整支持 | 完整支持 | 完整支持 | 完整支持 | 完整支持 |

## 逐一拆解：每种协议适合什么场景

### 1. Shadowsocks（SS / Shadowsocks-2022）

Shadowsocks 是历史最悠久、生态最成熟的轻量级代理协议。它通过精简的流加密/AEAD 加密（如 `aes-128-gcm`、`chacha20-ietf-poly1305` 及新一代 `2022-blake3-*`）封装流量，没有沉重的握手流程。

- **优势**：CPU 占用极低，手机端省电，在路由器和低功耗设备上也能跑出高吞吐。
- **典型用法**：目前绝大多数 **IPLC/IEPL 专线** 和 **BGP 中转机场** 仍然以 Shadowsocks 为主力协议，因为跨境段已经走内网或优化路由，不需要复杂伪装，越轻量延迟越低。

### 2. VMess（V2Ray 经典协议）

VMess 是 V2Ray 项目的初代核心协议，强调强认证与时间同步校验（客户端与服务器系统时间误差不能过大，否则会直接连不上），支持搭配 WebSocket、HTTP/2、gRPC 和 CDN 中转。

- **优势**：生态兼容面极广，几乎所有老旧客户端都能识别。
- **不足**：协议本身带有独立加密层，如果外层再套 TLS，就会出现“双重加密”，在移动端或高并发场景下额外消耗 CPU 和电量。如今新部署已逐渐转向 VLESS。

### 3. Trojan

Trojan 的设计思路非常克制：不再自己发明复杂的混淆方式，而是直接把代理流量塞进标准的 **TLS（HTTPS）** 隧道里。对外部审查设备来说，它看起来就像一次普通的加密网页访问；如果收到非法的探测请求，服务端会直接把请求转给正常的 Web 站点。

- **优势**：实现简洁、性能比 VMess+WS+TLS 更好、抗探测能力强、长期稳定性表现优秀。
- **典型用法**：中高端机场的常用主力协议，尤其适合既想要良好隐蔽性、又追求低延迟的用户。

### 4. VLESS（尤其是 VLESS + Reality）

VLESS 是 Xray 社区推出的无状态轻量协议，去掉了 VMess 冗余的内部加密，把加密任务完全交给外层的 TLS 或 **XTLS Reality**。

Reality 是近两年最受关注的传输层方案：它不需要站长自己购买域名和配置 SSL 证书，而是借用真实大站的 TLS 握手特征，彻底消除了自签证书和冷门域名带来的异常特征。

- **优势**：性能接近原生、隐蔽性极强、零额外加密开销，兼顾自建与机场分发。
- **注意点**：需要较新的客户端内核支持，建议通过[客户端选型对比](/clients/)选择基于 Mihomo 或 sing-box 的现代客户端。

### 5. Hysteria 2

前四种协议大多运行在 TCP 之上。在跨洋高延迟、高丢包的网络里，传统 TCP 只要一丢包就会大幅降速。Hysteria 2 另辟蹊径，基于 **QUIC（UDP）** 构建，并使用激进的自适应拥塞控制（Brutal），在丢包严重的弱网中依然能把带宽拉满。

- **优势**：在普通直连 VPS、跨美高丢包线路或酒店/校园弱网下，提速效果极其震撼。
- **局限**：由于依赖 UDP，部分地区家庭宽带或运营商会对大流量 UDP 限速（QoS），出现“刚测速很快、几分钟后掉速”的情况；此外手机端长时间高吞吐使用 UDP 会比 TCP 略微费电。

## 常见误区澄清

### 误区一：“SS 太老了，一定不如 VLESS 或 Hysteria 2”

协议本身没有绝对的高下之分，要看搭配的线路。在优质深港 IEPL 专线上，Shadowsocks 的延迟和稳定性往往比复杂的套娃协议更好；而在普通欧美直连线路上，VLESS Reality 或 Hysteria 2 则明显更占优势。

### 误区二：“订阅导入失败一定是机场挂了”

很多时候并不是机场节点失效，而是你还在使用早已停更的旧版 Clash for Windows 或 Clash for Android，旧内核无法解析 `vless` 的 `reality-opts` 或 `hysteria2` 字段。遇到解析报错时，建议先查看[常见故障排查中心](/fix/)并迁移到 Mihomo 内核客户端。

## 普通用户如何选择

- **如果你使用主流机场**：不需要过度纠结协议，优先选**延迟低、晚高峰不抖动、倍率合理**的节点；同线路下有 SS/Trojan 就日常主力使用，遇到弱网再切 Hysteria 2。你可以参考[机场品牌合集](/brands/)查看各服务商支持的协议类型。
- **如果你重视客户端兼容性**：无论 Windows 还是 Android，统一使用支持 Mihomo 内核的新一代客户端，就能一次性通吃 SS-2022、VMess、Trojan、VLESS Reality 和 Hysteria 2。具体配置入门可查看[Clash规则配置入门](/articles/clash-rules-and-rule-providers-guide/)。

## 常见问题解答

### 机场订阅里同时有Shadowsocks、Trojan和Hysteria 2，日常应该优先选哪个？

如果线路本身是 IPLC 专线或优质 BGP 中转，Shadowsocks（尤其是 SS-2022）和 Trojan 往往最稳、省电且延迟低；如果处于高丢包宽带或海外直连环境，可以优先尝试 VLESS Reality 或 Hysteria 2。

### V2Ray和VMess、VLESS是什么关系？

V2Ray 最初是一个开源代理平台名称，其原生核心协议叫 VMess；后来社区衍生出 Xray 项目，并推出了更轻量的 VLESS 协议。现在很多人仍习惯把 VMess 和 VLESS 统称为 V2Ray 系协议。

### Hysteria 2速度很快，为什么不是所有机场都全面普及？

Hysteria 2 基于 UDP 传输，部分地区运营商会针对大流量 UDP 实施限速（UDP QoS），导致某些宽带环境下反而比 TCP 协议更慢或断流。因此它更适合作为补充协议，而非唯一协议。

### 旧版Clash内核支持VLESS Reality和Hysteria 2吗？

原版已停止维护的 Clash 内核不支持 VLESS Reality 和 Hysteria 2。建议升级到基于 Mihomo（Clash Meta）内核的现代客户端，如 Clash Verge Rev、FlClash 或 Clash Mi。

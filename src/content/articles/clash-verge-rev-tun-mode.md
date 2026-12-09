---
title: "Clash Verge Rev TUN模式详解：服务模式安装、虚拟网卡与接管范围"
description: "详解Clash Verge Rev TUN模式的底层原理、服务模式（Service Mode）安装步骤、系统代理与TUN接管范围对比，以及开启TUN后断网、DNS泄漏和虚拟网卡冲突排查。"
category: "客户端教程"
articleType: "tutorial"
tags: ["Clash Verge Rev", "TUN模式", "服务模式", "虚拟网卡", "全局接管"]
primaryKeyword: "Clash Verge Rev TUN模式"
publishedAt: "2026-12-08"
updatedAt: "2026-12-08"
readingMinutes: 9
verificationStatus: "步骤已按主流版本核对"
sourceNote: "Clash梯子编辑部实操整理与客户端开源文档核对"
directAnswer: "Clash Verge Rev的TUN模式通过在操作系统创建一块虚拟网卡（通常基于Wintun），在网络层接管全机TCP/UDP流量，解决命令行、UWP应用、桌面客户端和游戏不遵循系统代理的问题。在Windows上开启TUN前，需先在「设置」中安装并激活「服务模式（Service Mode）」，再打开TUN开关即可。"
featured: false
schemaType: "HowTo"
faqs:
  - q: "开启TUN模式后，还需要同时开启「系统代理」吗？"
    a: "通常不需要，建议二选一即可。TUN模式已经在底层接管了包括浏览器在内的全部应用流量；同时开启系统代理虽一般不会彻底冲突，但可能增加额外的环回转发开销，或在排错时混淆流量来源。"
  - q: "为什么点击TUN模式开关提示需要管理员权限或无法打开？"
    a: "创建虚拟网卡和修改系统路由表属于高权限操作。如果未安装「服务模式（Service Mode）」，普通用户身份启动的Clash Verge Rev无法开启TUN。安装服务模式后，后台系统服务会代为提权，以后开机自启即可直接开关TUN。"
  - q: "开启TUN模式后，部分局域网设备（NAS、打印机、路由器后台）连不上了怎么办？"
    a: "请检查配置文件中是否已对私有IP段（192.168.0.0/16、10.0.0.0/8、172.16.0.0/12）设置直连，并在TUN设置中确认开启了「自动配置路由」与局域网绕过规则。"
  - q: "TUN模式里的堆栈（Stack）选system、gvisor还是mixed好？"
    a: "Windows平台日常推荐使用mixed（混合堆栈），它在TCP转发性能与UDP兼容性之间平衡最好；如果遇到极少数杀毒软件兼容问题或CPU占用偏高，可切换为system或gvisor对比测试。"
---

很多用户开启「系统代理」后，Chrome 和 Edge 浏览器都能流畅访问海外网站，但一打开 **PowerShell / Git / Docker / Steam / Telegram / 微软商店（UWP）** 却依然连接超时。

原因很简单：系统代理只是操作系统的一个「建议性配置」，**只有主动读取 HTTP 代理环境变量的软件才会走代理**，而大量命令行工具、游戏与原生客户端会直接向网卡发包，彻底无视系统代理。

要解决这类问题，就需要启用 Clash Verge Rev 的核心进阶功能——**TUN 模式（虚拟网卡模式）**。

## 一、系统代理 vs TUN 模式：接管范围全面对比

| 对比维度 | 系统代理（System Proxy） | TUN 模式（虚拟网卡） |
| :--- | :--- | :--- |
| **工作层级** | 应用层（HTTP / SOCKS5 协议） | 网络层（IP 协议层，类似系统级 VPN 虚拟网卡） |
| **浏览器支持** | 完美支持 | 完美支持 |
| **终端 / Git / npm / Python** | 默认不生效，需手动配置 `http_proxy` | **原生自动接管，无需配置环境变量** |
| **UDP 流量 / 游戏联机 / 语音** | 多数不支持或需要额外设置 | **原生支持 UDP 转发（需节点支持 UDP）** |
| **UWP 应用 / 微软商店** | 常因沙盒回环限制失败 | **正常接管** |
| **权限要求** | 普通用户权限即可 | 需要管理员权限或安装**服务模式（Service Mode）** |
| **是否仍遵循分流规则** | 是（遵循规则/全局/直连模式） | **是（依然遵循当前代理模式，并非强制全局）** |

> **常见误区纠正**：很多人以为「开 TUN 模式 = 开全局模式」，这是错误的。TUN 模式决定的是**「哪些软件的流量会被送进 Clash 内核」**，而送进内核后走直连还是走代理，依然由你选择的 [规则/全局/直连模式](/articles/clash-verge-rev-proxy-modes/) 决定。

## 二、Windows 11 安装「服务模式」并开启 TUN 教程

为了避免每次开机都弹出繁琐的 UAC 管理员确认框，强烈推荐通过 **服务模式（Service Mode）** 启用 TUN。

### 步骤 1：安装服务模式（Service Mode）

1. 打开 Clash Verge Rev，点击左侧 **「设置（Settings）」**。
2. 在 **「系统设置（System Setting）」** 区域找到 **「服务模式（Service Mode）」**，点击其右侧的盾牌图标或管理按钮。
3. 在弹出的窗口中点击 **「安装（Install）」**。
4. Windows 11 会弹出一次 UAC 管理员授权提示，点击 **「是」**。
5. 等待几秒，看到状态变为 **「已激活 / Active（绿色图标）」**，说明后台提权服务安装成功。

### 步骤 2：检查并调整 TUN 核心参数

在「设置」页面点击 **「TUN 模式」** 右侧的齿轮图标，核对以下关键参数：

| 参数项 | 推荐值 | 说明 |
| :--- | :--- | :--- |
| **堆栈（Stack）** | `mixed`（或 `gvisor`） | `mixed` 兼顾 TCP 吞吐性能与 UDP 稳定性，Windows 首选 |
| **设备名称（Device）** | `Meta` 或 `Clash` | 虚拟网卡在「网络连接」中的显示名称，保持默认即可 |
| **自动设置全局路由** | **开启（Auto Route）** | 自动添加默认路由，将本机流量导向虚拟网卡 |
| **自动检测出口网卡** | **开启（Auto Detect Interface）** | 自动识别当前上网的是有线网还是 Wi-Fi，防止路由死循环 |
| **严格路由（Strict Route）** | 按需开启 | 开启后可防 DNS 泄漏，但若导致局域网/虚拟机断网请关闭 |
| **DNS 劫持（DNS Hijack）** | `any:53` | 拦截局域网或系统发出的明文 53 端口 DNS 请求交由内核处理 |

### 步骤 3：开启 TUN 模式并关闭系统代理

1. 打开 **「TUN 模式」** 开关。
2. 建议顺手关闭上方的 **「系统代理」** 开关，减少重复代理层。
3. 按下 `Win + R` 输入 `ncpa.cpl` 回车，可以看到网络连接列表中多出了一张名为 `Meta` 或 `Wintun` 的虚拟网卡，表示已成功接管。

### 步骤 4：验证终端接管是否生效

打开 Windows Terminal 或 PowerShell，输入：

```powershell
curl.exe -I https://www.google.com
```

如果能迅速返回 `HTTP/1.1 200 OK` 或 `HTTP/2 200`，且在 Clash Verge Rev 的「连接」页面能看到 `curl.exe` 对应的连接记录，说明 TUN 模式已经完美生效。

## 三、TUN 模式搭配的 DNS 配置建议

TUN 模式高度依赖客户端内置 DNS 解析。如果你的订阅配置文件没有开启 DNS 模块，打开 TUN 后极易出现「能 ping 通 IP 但打不开任何网页」的现象。

可在覆写配置（Merge）中确保包含基础的 `fake-ip` DNS 配置（详见 [Clash YAML 配置文件入门](/articles/clash-yaml-config-basics/)）：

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
```

## 四、开启 TUN 模式后的常见冲突与排错

1. **开启 TUN 后全部断网**：
   - 检查是否开启了其他 VPN 软件（如公司内网 VPN、雷神/UU 游戏加速器、ZeroTier/Tailscale）。多张虚拟网卡抢夺默认路由会导致死循环，请先关闭其他虚拟网卡工具测试。
   - 检查配置文件中 `dns.enable` 是否为 `true`，若为 `false` 会导致域名无法解析。
2. **Hyper-V / WSL2 / Docker 容器无法联网**：
   - 关闭 TUN 设置中的 **「严格路由（Strict Route）」**，并将 WSL2 网段加入路由排除或直连规则。
3. **关闭软件后电脑依然断网**：
   - 异常崩溃（如任务管理器强杀进程）可能导致系统路由未及时清理。重新打开 Clash Verge Rev 后再正常通过托盘右键「退出」，即可自动恢复路由；若仍异常，重启网卡即可。

更多虚拟网卡与 DNS 异常的深度排查，可前往 [故障排错专区](/fix/) 或回到 [Clash 完整入门指南](/clash-guide/) 查看。

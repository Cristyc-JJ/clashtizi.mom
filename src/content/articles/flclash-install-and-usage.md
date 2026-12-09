---
title: "FlClash安装与使用教程：跨平台轻量化Mihomo客户端上手指南"
description: "详解FlClash在Windows、macOS与Android上的安装方法、订阅导入、节点测速、TUN虚拟网卡开启及多端备份同步技巧，带你快速上手这款轻量化Mihomo客户端。"
category: "客户端教程"
articleType: "tutorial"
tags: ["FlClash", "Mihomo客户端", "跨平台代理", "安装教程", "Android代理"]
primaryKeyword: "FlClash安装与使用"
publishedAt: "2026-12-08"
updatedAt: "2026-12-08"
readingMinutes: 8
verificationStatus: "步骤已按主流版本核对"
sourceNote: "Clash梯子编辑部实操整理与客户端开源文档核对"
directAnswer: "FlClash是一款基于Flutter开发、内置Mihomo内核的开源跨平台代理客户端，支持Windows、macOS、Linux与Android。下载对应平台安装包后，进入「配置」页通过URL导入Clash订阅，回到「仪表盘」点击右下角启动按钮开启代理，并在「代理」页选择合适节点即可开始使用。"
featured: false
schemaType: "HowTo"
faqs:
  - q: "FlClash和Clash Verge Rev该怎么选？"
    a: "如果你主要在电脑上使用，需要丰富的覆写脚本（Merge/Script）和精细化系统代理参数，首选Clash Verge Rev；如果你同时使用Android手机和Windows/macOS电脑，希望多端界面完全一致、轻巧直观且支持WebDAV配置同步，FlClash会非常顺手。"
  - q: "Android手机安装FlClash时应该下载哪个APK架构？"
    a: "绝大多数近五年发布的安卓手机（骁龙、天玑、麒麟等芯片）均选择arm64-v8a版本；如果不确定设备架构，可下载包含全架构的通用安装包，但文件体积会稍大一些。"
  - q: "FlClash在Windows上开启虚拟网卡（TUN）提示权限不足怎么办？"
    a: "FlClash在Windows开启TUN需要管理员权限。可以右键FlClash快捷方式→「属性」→「兼容性」→勾选「以管理员身份运行此程序」，重启软件后再打开虚拟网卡开关即可。"
  - q: "FlClash支持导入Shadowrocket或V2Ray的纯Base64订阅吗？"
    a: "FlClash底层基于Mihomo内核，最原生、最稳定的格式仍是标准Clash/Mihomo YAML订阅。若遇到非标准订阅，建议先在服务商后台复制Clash专用链接。"
---

在现代 [Mihomo 内核](/articles/what-is-mihomo-core/) 客户端阵营中，除了桌面端热门的 Clash Verge Rev 之外，**FlClash** 凭借极高的颜值、轻量化设计与真正意义上的**全平台统一体验**（Windows / macOS / Linux / Android），迅速成为许多多设备用户的首选工具。

本文将带你完成 FlClash 的跨平台安装、订阅导入、代理启动与日常进阶设置。

## 一、FlClash 的核心优势与适用人群

相比传统桌面客户端与移动端各自为政的局面，FlClash 使用 Flutter 框架编写了一套响应式界面，主要特点如下：

- **多端操作零学习成本**：电脑端与安卓手机端菜单结构几乎一致，学会一个平台就能无缝上手另一个平台。
- **内置最新 Mihomo 内核**：原生支持 VLESS Reality、Hysteria2、TUIC 等现代高速协议，无需手工下载替换内核。
- **自适应仪表盘**：首页直接集成运行状态开关、实时流量曲线、当前出口节点与内存占用监控，信息直观。
- **WebDAV 云同步**：支持将你的订阅配置与偏好设置备份到坚果云等 WebDAV 服务，换机或跨端恢复只需一键。

## 二、各平台安装包选择与下载指南

前往 FlClash 的 GitHub 官方 Releases 页面，按设备类型下载对应文件：

| 操作系统 | 推荐安装包后缀 | 注意事项 |
| :--- | :--- | :--- |
| **Windows 10/11 (x64)** | `FlClash-x.x.x-windows-amd64-setup.exe` | 推荐标准安装版；另有 `.zip` 便携版可选 |
| **macOS (Apple Silicon)** | `FlClash-x.x.x-macos-arm64.dmg` | M1/M2/M3/M4 芯片专用 |
| **macOS (Intel)** | `FlClash-x.x.x-macos-amd64.dmg` | 旧款 Intel 处理器 Mac 专用 |
| **Android 手机/平板** | `FlClash-x.x.x-android-arm64-v8a.apk` | 99% 主流安卓设备适用 |
| **Linux 桌面** | `.AppImage` / `.deb` / `.rpm` | 按发行版包管理器选择 |

> **安全提示**：macOS 首次打开未签名开源应用若提示「已损坏」或「无法验证开发者」，可在系统「隐私与安全性」中点击「仍要打开」；Windows 若遇 SmartScreen 拦截，点击「更多信息」→「仍要运行」即可。

## 三、首次上手：4 步完成订阅导入与联网

下面以桌面端与安卓端通用逻辑，演示从零启动 FlClash 的完整步骤：

### 步骤 1：导入 Clash 订阅链接

1. 启动 FlClash，点击左侧（移动端在底部）导航栏的 **「配置（Profiles）」**。
2. 点击右下角的 **`+`** 号按钮，选择 **「URL」**。
3. 在输入框中粘贴你的 Clash/Mihomo 订阅地址（例如 `https://example.com/sub`），点击确定等待拉取。
4. 导入完成后，**点击选中该配置卡片**，确认卡片右侧出现勾选状态。

> 如果你有本地编辑好的 `.yaml` 文件，也可在点击 `+` 号后选择 **「文件（File）」** 直接加载；关于 YAML 文件结构可参考 [Clash YAML 配置文件入门](/articles/clash-yaml-config-basics/)。

### 步骤 2：开启代理核心开关

1. 切换到 **「仪表盘（Dashboard）」** 页面。
2. 点击页面右下角醒目的 **播放/运行按钮**，启动 Mihomo 内核。
3. **桌面端注意**：启动后确认仪表盘中的 **「系统代理（System Proxy）」** 卡片处于开启状态；如果你需要让命令行、游戏也走代理，可以开启 **「虚拟网卡（TUN）」**（Windows 需以管理员身份运行）。
4. **Android 端注意**：首次点击运行会弹出系统「网络连接请求（创建 VPN 通道）」，点击 **「确定」** 授权后，状态栏出现钥匙/VPN 图标即表示开始接管。

### 步骤 3：切换节点与延迟测速

1. 点击导航栏进入 **「代理（Proxies）」** 页面。
2. 在页面上方可快速切换 **规则（Rule） / 全局（Global） / 直连（Direct）** 三种模式，日常推荐保持 **规则模式**（模式差异可参考 [代理模式详解](/articles/clash-verge-rev-proxy-modes/)）。
3. 点击策略组卡片右上角的测速图标，等待节点显示延迟毫秒数后，选中延迟较低且地区符合需求的节点。

### 步骤 4：设置自动更新订阅

1. 回到「配置」页，点击已导入配置卡片右侧的菜单图标 → **「编辑」**。
2. 开启 **「自动更新」**，将更新周期设为 **24 小时（1 天）**，避免节点端口变动导致日后失效。

## 四、进阶实用功能推荐

用熟基础功能后，FlClash 还有几个非常实用的效率设置值得开启：

1. **Android 分应用代理（访问控制）**：
   - 在移动端「工具」或「访问控制」中，可选择「黑名单模式」把银行、外卖、国内视频等 App 排除出代理通道，既省电又能彻底避免国内 App 触发风控。
2. **自定义仪表盘布局**：
   - 在「仪表盘」右上角点击编辑按钮，可以自由增删网络速度图、当前代理节点、系统代理开关、TUN 开关等小组件，打造最顺手的控制面板。
3. **WebDAV 跨端同步**：
   - 进入「工具」→「备份与恢复」，填入你的 WebDAV 地址与账号密码，即可一键将电脑上调好的配置同步到手机端，免去重复复制订阅链接的麻烦。

## 五、常见问题速查

- **启动后网页无法访问**：检查「配置」页是否已勾选生效配置，并确认「代理」页节点测速非全部超时；若桌面端只开了运行按钮但没开「系统代理」或「TUN」，浏览器也不会走代理。
- **Android 锁屏一段时间后断流**：这是手机系统后台杀进程所致，请前往手机「应用管理」将 FlClash 电池策略设为「无限制」，并在最近任务界面将其加锁固定。

如需了解更多跨平台客户端对比或疑难排错，可以查看 [Clash Mi 使用教程](/articles/clash-mi-usage-guide/)、访问 [故障排错专区](/fix/) 或查阅 [Clash 新手总指南](/clash-guide/)。

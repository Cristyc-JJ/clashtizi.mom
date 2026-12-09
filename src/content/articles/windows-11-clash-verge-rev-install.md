---
title: "Windows 11 Clash Verge Rev安装教程：从下载、内核核对到首次启动"
description: "手把手教你完成Windows 11系统下Clash Verge Rev的下载校验、安装包选择、Mihomo内核切换、系统代理开启与首次启动排错，适合新手一次配置成功。"
category: "客户端教程"
articleType: "tutorial"
tags: ["Clash Verge Rev", "Windows 11", "安装教程", "Mihomo内核", "客户端配置"]
primaryKeyword: "Windows 11 Clash Verge Rev安装"
publishedAt: "2026-12-08"
updatedAt: "2026-12-08"
readingMinutes: 8
verificationStatus: "步骤已按主流版本核对"
sourceNote: "Clash梯子编辑部实操整理与客户端开源文档核对"
directAnswer: "在Windows 11上安装Clash Verge Rev，需前往GitHub官方Releases页面下载对应架构（通常为x64）的setup.exe或msi安装包。安装完成后以普通用户启动，在「设置」中确认内核为Mihomo（Clash Meta），导入有效订阅并开启「系统代理」即可正常使用。"
featured: false
popularRank: 5
schemaType: "HowTo"
faqs:
  - q: "Windows 11安装Clash Verge Rev时弹出SmartScreen安全提示怎么办？"
    a: "由于开源项目未购买昂贵的商业EV代码签名证书，Windows Defender SmartScreen首次运行安装包时可能会拦截。只要确认文件来自GitHub官方Releases页面，点击「更多信息」再选择「仍要运行」即可继续安装。"
  - q: "setup.exe安装包和portable便携版有什么区别？"
    a: "setup.exe会写入系统安装目录并自动创建开始菜单快捷方式与卸载项，更适合主力电脑长期使用；portable便携版解压即用、配置可集中在同级目录，适合U盘携带或不希望写入系统注册表的场景。"
  - q: "安装完成后打不开界面或闪退是什么原因？"
    a: "常见原因包括Windows 11缺少WebView2 Runtime运行库、安全软件误删Mihomo内核文件，或旧版本残留配置冲突。建议先安装Microsoft Edge WebView2运行时，再将安装目录加入Defender排除项。"
  - q: "Clash Verge Rev和原版Clash Verge有什么区别？"
    a: "原版Clash Verge已停止维护，Clash Verge Rev是社区接手并持续迭代的继任版本，内置最新Mihomo内核支持、更完善的TUN服务模式与UI交互优化，目前是Windows平台首选。"
---

对于刚接触代理工具的 Windows 11 用户来说，**Clash Verge Rev** 是目前桌面端最稳定、维护最活跃的图形化客户端之一。它基于 Tauri 框架构建，内存占用远低于传统 Electron 应用，并原生支持现代 **Mihomo（原 Clash.Meta）** 内核。

本文将从系统架构核对、安装包选择、安全校验、内核确认到首次启动排错，完整梳理 Windows 11 安装 Clash Verge Rev 的每一步操作。

## 一、安装前准备：确认系统架构与运行环境

在下载安装包之前，先花 30 秒确认电脑的 CPU 架构与基础组件，可以避免 90% 的安装报错。

1. **查看系统架构**：按下 `Win + I` 打开 Windows 11「设置」→ 进入「系统」→「系统信息」，查看「系统类型」。
   - 绝大多数 Intel / AMD 处理器电脑显示为 **基于 x64 的处理器**，对应下载 `x64` 版本。
   - 搭载高通骁龙芯片的 Surface 或 ARM 笔记本显示为 **基于 ARM 的处理器**，对应下载 `arm64` 版本。
2. **确认 WebView2 运行时**：Clash Verge Rev 依赖 Windows 系统内置的 Edge WebView2 渲染界面。Windows 11 默认自带该组件，如果你使用过精简版系统并卸载了 Edge，建议提前从微软官网安装 **Microsoft Edge WebView2 Evergreen Standalone Installer**。
3. **清理冲突软件**：如果电脑上曾安装过原版 Clash for Windows（CFW）或其他代理工具，建议先关闭其「系统代理」与「开机自启」，避免本地端口（默认 `7897` 或 `7890`）发生占用冲突。

## 二、选择正确的 Windows 11 安装包类型

在 GitHub 官方 Releases 页面，每次发布都会提供多种后缀的文件。不同安装包的适用场景如下表所示：

| 文件名特征 | 安装方式 | 优点 | 适用人群 |
| :--- | :--- | :--- | :--- |
| `Clash.Verge_x.x.x_x64-setup.exe` | 标准 NSIS 向导安装 | 支持自定义路径、自动创建快捷方式、覆盖升级方便 | **绝大多数普通用户（推荐）** |
| `Clash.Verge_x.x.x_x64_zh-CN.msi` | Windows Installer 安装 | 支持企业静默部署，系统卸载记录规范 | 习惯 MSI 管理或批量部署的用户 |
| `Clash.Verge_x.x.x_x64_portable.zip` | 绿色便携压缩包 | 免安装、解压即用、配置与程序分离清晰 | 需要在多台电脑或 U 盘间迁移配置的用户 |
| `Clash.Verge_x.x.x_arm64-setup.exe` | ARM64 标准安装 | 原生适配高通骁龙 Windows 设备，性能无转译损耗 | ARM 架构 Windows 11 笔记本用户 |

> **安全提醒**：请务必通过开源项目官方 Releases 页面获取安装包，切勿在搜索引擎广告位或第三方下载站下载来路不明的「破解版」「汉化整合版」，以防被植入木马或劫持订阅链接。

## 三、Windows 11 安装步骤详解

下面以最推荐的 `x64-setup.exe` 为例，演示标准安装流程：

### 步骤 1：运行安装程序并处理 SmartScreen 提示

双击下载好的 `Clash.Verge_x.x.x_x64-setup.exe`。如果 Windows 11 弹出蓝色的「Windows 已保护你的电脑」拦截窗口：
1. 点击窗口左侧的 **「更多信息」**。
2. 核对应用名称无误后，点击右下角的 **「仍要运行」**。

### 步骤 2：完成安装向导

1. 在安装作用域页面，可选择「仅为我安装（推荐，无需每次提权）」或「为使用此电脑的所有用户安装」。如果你后续计划使用 [TUN 模式虚拟网卡接管](/articles/clash-verge-rev-tun-mode/)，选择「所有用户」通常能减少权限提示。
2. 选择安装目录。**强烈建议路径中不要包含中文字符或特殊符号**，例如保持默认的 `C:\Program Files\Clash Verge` 或修改为 `D:\Tools\ClashVerge`。
3. 点击「安装」，等待约 10 秒即可完成。勾选「运行 Clash Verge」并点击「完成」。

### 步骤 3：添加 Windows Defender 排除项（防误杀）

代理内核属于网络流量转发程序，偶尔会被安全软件误报并隔离内核可执行文件（`verge-mihomo.exe`），导致启动后无法联网。建议安装后执行一次防护白名单设置：
1. 打开「Windows 安全中心」→「病毒和威胁防护」→「管理设置」。
2. 下滑找到「排除项」→ 点击「添加或删除排除项」。
3. 选择「文件夹」，将 Clash Verge Rev 的安装目录添加进去。

## 四、首次启动必做：内核核对与基础配置

首次打开软件后，左侧导航栏提供「代理」「配置」「连接」「规则」「日志」「测试」「设置」等核心模块。先不要急着打开开关，按以下顺序完成初始化核对：

### 1. 核对 Mihomo 内核版本

点击左侧 **「设置」** → 找到 **「Clash 设置」** → **「Clash 内核」**：
- 确认当前选中项为 **Mihomo（Clash Meta）** 或 **Mihomo Alpha**。
- 如果你想深入了解内核差异与协议支持，可以阅读 [Mihomo 内核演进与协议支持详解](/articles/what-is-mihomo-core/)。
- 顺手检查 **「端口设置」**，Clash Verge Rev 默认混合端口（Mixed Port）一般为 `7897`。如果你同时使用其他依赖 `7890` 端口的工具，可在此处修改并重启内核生效。

### 2. 开启系统代理与验证基础运行

在导入订阅前，建议先按 [Clash Verge Rev 订阅导入教程](/articles/clash-verge-rev-subscription-import/) 完成节点配置导入，然后再回到「设置」页面进行以下检查：

| 设置项 | 推荐状态 | 作用说明 |
| :--- | :--- | :--- |
| 系统代理（System Proxy） | **开启** | 自动配置 Windows 11 的 HTTP/HTTPS 代理，浏览器立即生效 |
| TUN 模式 | 按需开启 | 接管命令行、游戏、UWP 应用等不走系统代理的流量 |
| 开机自启 | **开启** | 电脑重启后自动后台运行，免去每次手动打开 |
| 静默启动 | **开启** | 开机自启时直接最小化到右下角系统托盘，不弹出主窗口 |
| 允许局域网连接 | 默认关闭 | 仅在需要让手机、游戏机共用电脑代理时开启 |

### 3. 检查系统托盘图标与代理状态

最小化主窗口后，可以在 Windows 11 右下角任务栏托盘找到 Clash Verge Rev 图标：
- 右键点击托盘图标，可快速切换「规则 / 全局 / 直连」模式，或一键开关「系统代理」与「TUN 模式」。
- 关于三种模式的适用场景，推荐阅读 [规则模式、全局模式与直连模式详解](/articles/clash-verge-rev-proxy-modes/)。

## 五、首次启动常见故障排查

如果安装后遇到界面空白、内核启动失败或浏览器无法上网，请按以下清单逐项定位：

1. **提示内核启动失败（Core Error）**：
   - 检查安装目录内是否存在 `verge-mihomo.exe`，若消失说明被杀毒软件隔离，请恢复文件并添加排除项。
   - 检查是否有其他软件占用了 `7897` 端口，可在「设置」→「端口设置」中更换为 `17897` 测试。
2. **主界面一直转圈或白屏**：
   - 右键桌面图标选择「以管理员身份运行」测试一次；若依旧白屏，重新安装微软官方 WebView2 Runtime。
3. **开启系统代理后所有网页打不开**：
   - 检查是否已选中有效配置文件，且在「代理」页面测试节点有延迟数值返回。
   - 若仍异常，请前往 [故障排错专区](/fix/) 查看系统代理劫持与 DNS 污染专项修复指南，或回看 [Clash 完整入门指南](/clash-guide/) 梳理全流程。

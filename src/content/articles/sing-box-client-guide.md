---
title: "sing-box VPN客户端使用指南：多平台部署、现代协议与规则集入门"
description: "全面介绍通用现代代理内核 sing-box 的跨平台生态、核心架构优势、VLESS Reality 与 Hysteria 2 协议支持、JSON 基础配置骨架与规则集（Rule Set）实战入门。"
category: "客户端教程"
isPillar: false
isHowTo: true
publishedDate: "2026-12-10"
updatedDate: "2026-12-10"
keywords:
  - "sing-box教程"
  - "sing-box客户端"
  - "sing-box配置"
  - "sing-box规则集"
  - "现代VPN协议客户端"
relatedSlugs:
  - "mihomo-rules-tun-guide"
  - "clash-verge-rev-guide"
  - "shadowrocket-subscription-guide"
  - "vpn-evening-peak-slow-troubleshooting"
order: 18
---

随着跨境网络传输协议从早期的 Shadowsocks、VMess 逐步演进到 VLESS Reality、Hysteria 2、TUIC 与 WireGuard 等新一代协议，传统代理内核在协议碎片化、内存开销以及跨平台统一维护上的短板愈发明显。**sing-box** 正是在这一背景下诞生的通用代理平台内核。它采用 Go 语言编写，以高度模块化的 JSON 配置为核心，原生统一支持绝大多数现代代理协议、TUN 虚拟网卡、精细化 DNS 路由以及二进制规则集（`.srs`），并且官方直接维护了覆盖 iOS、macOS、Android、Windows 与 Linux 的多端运行环境。

对于希望在手机、电脑与软路由之间保持一致分流逻辑，或者想完整发挥 Hysteria 2、VLESS Reality 等现代协议特性的进阶用户来说，sing-box 是非常值得掌握的工具。本文将带你理清 sing-box 的多平台客户端选型、核心 JSON 配置结构、规则集入门方法以及常见版本迁移避坑点。你也可以结合 [客户端配置导航](/clients/) 与 [Mihomo 规则与 TUN 模式教程](/tutorials/mihomo-rules-tun-guide/) 进行横向对照。

## 一、sing-box 的核心特点与多平台客户端生态

与单纯的图形化 App 不同，sing-box 首先是一个高性能的底层内核，其次围绕该内核衍生出了官方图形客户端与多款成熟的第三方 GUI 客户端。

### 1. 为什么越来越多用户转向 sing-box？

- **原生多协议统一支持**：无需安装额外插件，单一二进制即可同时支持 Shadowsocks、Trojan、VMess、VLESS（含 Reality）、Hysteria 2、TUIC、WireGuard 等主流与前沿协议。
- **严谨的路由与 DNS 分流引擎**：路由规则（`route`）与 DNS 规则（`dns`）采用高度一致的匹配语法，支持域名、IP 段、协议嗅探（Sniff）、进程名与远程二进制规则集（`rule_set`），减少旧版 GeoSite/GeoIP 全量加载带来的内存浪费。
- **跨平台配置高度一致**：同一套核心分流思路可以平滑复用在 macOS、iOS、Android、Windows 与 Linux 服务器上，大幅降低多设备维护成本。

### 2. 主流平台客户端选型对照表

不同操作系统上运行 sing-box 的方式略有差异，下表整理了各平台常见且稳定的使用形态：

| 操作系统 | 推荐客户端形态 | 配置方式特点 | 适用人群 |
| :--- | :--- | :--- | :--- |
| macOS / iOS / tvOS | 官方图形客户端 `SFM` / `SFI` / `SFT` | 原生系统网络扩展（Network Extension），支持远程配置链接导入 | 追求原汁原味官方体验、熟悉 sing-box JSON 的苹果生态用户 |
| Android | 官方 `SFA` 或第三方 GUI（如 NekoBox / Hiddify） | 官方版纯净轻量；第三方 GUI 对常规订阅链接转换更友好 | 希望兼顾现代协议与便捷订阅导入的安卓用户 |
| Windows / Linux 桌面 | GUI 客户端（如 GUI.for.SingBox、Hiddify）或官方命令行内核 | GUI 工具降低手写 JSON 门槛；命令行适合开发者与系统服务常驻 | 开发者、重度多协议用户及需要精细路由控制的桌面用户 |
| 软路由 / Linux 网关 | 官方 `sing-box` 二进制 + `systemd` 服务 | 配合 TUN 或 TProxy 实现局域网透明代理，资源占用可控 | 家庭局域网统一分流或小型办公网络部署 |

## 二、现代协议支持与适用场景对照表

sing-box 最大的技术优势之一是对现代传输协议的一流支持。如果你的订阅服务提供了多种协议出口（可在 [VPN节点与线路专题](/vpn-nodes/) 与 [VPN推荐榜](/vpn-ranking/) 了解各品牌协议口径），可以参考下表决定何时优先启用对应协议：

| 协议名称 | 底层传输层 | 核心特征 | 典型适用场景 |
| :--- | :--- | :--- | :--- |
| **VLESS + Reality** | TCP / TLS 伪装 | 无需自备域名与证书，直接借用真实合规站点 TLS 指纹特征 | 公网直连或对传输特征隐蔽性要求较高的网络环境 |
| **Hysteria 2** | QUIC（基于 UDP） | 针对高丢包、高延迟链路做激进拥塞控制优化 | 晚高峰公网丢包严重、跨洋远距离链路提速（需运营商不限速 UDP） |
| **Trojan** | TCP + 标准 TLS | 流量形态贴近常规 HTTPS 网页流量，结构简洁稳定 | 专线或中转架构下的长期稳定主力协议，兼容性极广 |
| **Shadowsocks（AEAD / 2022）** | TCP / UDP | 协议开销极小、加解密效率高，2022 版增强抗重放能力 | IPLC / IEPL 专线场景下追求低延迟与高效率传输 |
| **TUIC v5** | QUIC（基于 UDP） | 支持 0-RTT 握手与多路复用，降低并发请求等待 | 移动网络切换频繁、多并发小请求较多的网页与 App 场景 |

需要提醒的是，基于 UDP 的 Hysteria 2 与 TUIC 虽然在弱网与高丢包环境下表现亮眼，但部分地区运营商在晚高峰可能对持续大流量的 UDP 连接实施限速（QoS）。如果在晚间遇到异常降速，可参考 [VPN 晚高峰速度慢排查指南](/tutorials/vpn-evening-peak-slow-troubleshooting/) 及时切换回 TCP 类协议（如 Trojan 或 VLESS）进行对照验证。

## 三、sing-box 基础 JSON 配置骨架详解

与 Mihomo 使用 YAML 不同，sing-box 严格使用 **JSON** 格式配置文件。一个完整的 sing-box 配置主要由五大顶层模块组成：`log`（日志）、`dns`（域名解析）、`inbounds`（入站接管）、`outbounds`（出站节点与策略组）以及 `route`（路由分流与规则集）。

下面是一个精简、结构清晰且符合现代 sing-box 规范（使用 `rule_set` 替代旧版内置 `geoip`/`geosite`）的基础配置示例，帮助你快速看懂各模块之间的衔接关系：

```json
{
  "log": {
    "level": "info",
    "timestamp": true
  },
  "dns": {
    "servers": [
      {
        "tag": "dns_proxy",
        "address": "https://1.1.1.1/dns-query",
        "detour": "proxy"
      },
      {
        "tag": "dns_direct",
        "address": "https://223.5.5.5/dns-query",
        "detour": "direct"
      }
    ],
    "rules": [
      {
        "outbound": "any",
        "server": "dns_direct"
      },
      {
        "rule_set": "geosite-cn",
        "server": "dns_direct"
      }
    ],
    "final": "dns_proxy",
    "strategy": "ipv4_only"
  },
  "inbounds": [
    {
      "type": "tun",
      "tag": "tun-in",
      "interface_name": "singtun0",
      "address": ["172.19.0.1/30"],
      "auto_route": true,
      "strict_route": true,
      "stack": "mixed"
    }
  ],
  "outbounds": [
    {
      "type": "selector",
      "tag": "proxy",
      "outbounds": ["hk-node-01", "jp-node-01", "direct"],
      "default": "hk-node-01"
    },
    {
      "type": "trojan",
      "tag": "hk-node-01",
      "server": "hk.example.com",
      "server_port": 443,
      "password": "your-password",
      "tls": {
        "enabled": true,
        "server_name": "hk.example.com"
      }
    },
    {
      "type": "hysteria2",
      "tag": "jp-node-01",
      "server": "jp.example.com",
      "server_port": 443,
      "password": "your-password",
      "tls": {
        "enabled": true,
        "server_name": "jp.example.com"
      }
    },
    {
      "type": "direct",
      "tag": "direct"
    }
  ],
  "route": {
    "auto_detect_interface": true,
    "final": "proxy",
    "rules": [
      {
        "action": "sniff"
      },
      {
        "protocol": "dns",
        "action": "hijack-dns"
      },
      {
        "ip_is_private": true,
        "outbound": "direct"
      },
      {
        "rule_set": ["geosite-cn", "geoip-cn"],
        "outbound": "direct"
      }
    ],
    "rule_set": [
      {
        "tag": "geosite-cn",
        "type": "remote",
        "format": "binary",
        "url": "https://example.com/rule-set/geosite-cn.srs",
        "download_detour": "proxy"
      },
      {
        "tag": "geoip-cn",
        "type": "remote",
        "format": "binary",
        "url": "https://example.com/rule-set/geoip-cn.srs",
        "download_detour": "proxy"
      }
    ]
  }
}
```

### 读懂这份配置里的四个关键设计

1. **`action: "sniff"` 与 `action: "hijack-dns"`**：这是较新版本 sing-box 推行的路由动作写法（取代了早期写在 `inbounds` 里的 `sniff` 与 `dns-out` 出站）。它先嗅探连接中的域名信息，再把 53 端口的 DNS 请求直接交给内置 DNS 模块处理，结构更清晰。
2. **`dns` 模块中的 `outbound: "any"`**：这条规则专门用于解析节点服务器本身（例如 `hk.example.com`）的域名，强制其走国内直连 DNS，避免出现“为了连上代理节点而先去通过代理节点解析自己域名”的死循环。
3. **`rule_set` 二进制规则集（`.srs`）**：sing-box 已经全面转向按需加载的 `.srs` 规则集，只拉取你真正用到的 `geosite-cn`、`geoip-cn` 或 `ai` 分组，内存占用相比传统全量规则库大幅下降。
4. **`strategy: "ipv4_only"`**：在不需要纯 IPv6 代理的场景下，明确限定 IPv4 优先或仅 IPv4，可以显著减少双栈宽带环境下因节点不支持 IPv6 引发的超时回退。

## 四、从零部署 sing-box 的五步实操清单

如果你打算在电脑或手机上初次尝试 sing-box，建议按照以下五步稳妥推进，避免一开始就因为手动拼写 JSON 语法错误而挫败：

1. **优先确认服务商是否提供 sing-box 专用订阅**：先登录服务商后台查看是否直接提供 `sing-box` 格式订阅链接。若仅提供 Clash 或通用订阅，可使用支持多格式自动转换的客户端（如 GUI.for.SingBox、Hiddify 或可信的本地转换工具），切勿将私密订阅链接随意粘贴到来源不明的公共在线转换网站。
2. **用命令行预检配置文件语法**：在桌面端或服务器修改 JSON 配置后，启动前务必执行官方校验命令：
   ```bash
   sing-box check -c config.json
   ```
   如果 JSON 存在多余逗号、废弃字段或引用了不存在的 `tag`，该命令会直接指出精确位置，避免启动后静默失败。
3. **验证规则集缓存下载是否通畅**：首次启动包含 `remote` 类型 `rule_set` 的配置时，如果 `download_detour` 指向代理而代理节点尚未就绪，或直连无法访问托管地址，内核可能无法拉取 `.srs` 文件。建议先确认规则集 URL 可达，并在日志中观察规则集下载成功提示。
4. **按地区与用途拆分 `selector` 策略组**：参考 [香港、日本、新加坡和美国 VPN 节点选择指南](/tutorials/hk-jp-sg-us-vpn-nodes-guide/)，在 `outbounds` 中分别为日常浏览与海外 AI 服务设立独立的 `selector` 出口，并将 AI 域名规则集放在 `geosite-cn` 之前。
5. **检查系统路由与端口占用**：开启 TUN 入站时，Windows 需要管理员权限运行，macOS/Linux 需要 root 或相应网络权限；同时确认本地没有同时运行 Clash Verge Rev 或其他开启了 TUN 模式的代理客户端，防止虚拟网卡路由冲突。

## 五、sing-box 常见版本升级与使用避坑要点

1. **高度留意大版本语法变更**：sing-box 迭代节奏较快，从早期 1.8/1.9 到 1.11+ 版本，陆续废弃了内置 `geoip`/`geosite`、旧版 `dns` 出站类型以及 `inbound` 级别的 `sniff` 字段。网上搜索到的旧教程配置直接复制进新版内核往往会报 `deprecated` 或直接拒绝启动，务必以当前安装版本的 `sing-box check` 提示为准。
2. **不要在 JSON 末尾多留逗号**：JSON 语法比 YAML 更严格，数组或对象最后一项后面如果多了一个逗号（trailing comma），会导致整个配置文件解析失败。
3. **移动端与桌面端分别控制内存与日志级别**：在 iOS（SFI）上，系统对 Network Extension 进程有严格的内存上限（通常为数十 MB）。因此移动端配置切忌引入过多庞大的自定义规则集，日常日志级别建议保持 `warn` 或 `error`，避免因内存超限导致后台被系统强杀断连。遇到异常断流时可对照 [故障排查中心](/troubleshooting/) 逐项检查。
4. **合理规划出站策略组与自动测速参数**：在 sing-box 的 `outbounds` 中，`selector` 适合手动固定地区出口，而 `urltest` 适合需要自动挑选低延迟节点的通用日常分组。如果使用了 `urltest`，建议将 `interval`（测速间隔）设为较合理的周期（例如 `3m` 或 `5m`），并将 `tolerance`（容差）设在 `50` 左右，避免因几毫秒的正常抖动导致后台频繁切换出口节点，影响长连接与登录态稳定。

## 六、sing-box 与 Mihomo 选型及日常迁移建议

不少用户在配置桌面端与移动端时，都会纠结到底应该选择以 Clash Verge Rev 为代表的 Mihomo 生态，还是全面转向 sing-box 生态。两者在底层能力上都已经非常成熟，真正的差异在于配置习惯、客户端形态与服务商订阅的原生支持度。

### 1. 订阅兼容性与上手门槛对比

目前市面上绝大多数订阅服务商默认下发的依然是 Clash YAML 格式或 Shadowrocket 通用格式，真正直接提供新版 sing-box JSON 订阅链接的服务商相对较少。因此：
- 如果你希望“复制链接即用、尽量少折腾配置文件”，并且主要在 Windows、macOS 上使用，优先选择 [Clash Verge Rev](/tutorials/clash-verge-rev-guide/) 搭配 Mihomo 内核会明显更省心；
- 如果你习惯使用官方原生苹果客户端（SFI/SFM）、需要在 Linux 软路由与多终端之间维护一套高度一致的 JSON 规则体系，或者希望第一时间跟进 VLESS Reality、Hysteria 2 与最新路由动作语法，sing-box 的结构化设计会让你在长期维护中受益更多。

### 2. 从旧配置平滑迁移到 sing-box 的实用步骤

如果你已经有一套熟悉的 Mihomo 分流习惯，打算逐步迁移到 sing-box，建议按三个小步骤推进，避免一次性改动过多导致排障困难：
1. **先跑通最小可用骨架**：只保留 2 个常用地区节点（例如 1 个香港节点、1 个日本节点）、1 个 `selector` 分组、基础 `tun` 入站以及 `geosite-cn` / `geoip-cn` 规则集，先验证国内外基础分流与 DNS 解析完全正常。
2. **再叠加业务分组与规则集**：在最小骨架稳定运行后，再按需加入海外 AI 规则集、开发镜像规则集以及独立的地区策略组，每增加一组就用 `sing-box check -c config.json` 校验一次。
3. **最后再部署到移动端与常驻服务**：在桌面端充分验证无误后，再精简规则集并同步到 iOS（SFI）或 Android（SFA），避免在手机上直接反复调试复杂 JSON 文本。

## 常见问题（FAQ）

### Q1：新手应该直接用 sing-box，还是先用 Clash Verge Rev / Shadowrocket？
如果你刚接触跨境网络工具，且服务商默认提供的是 Clash 或 Shadowrocket 订阅链接，优先使用 [Clash Verge Rev](/tutorials/clash-verge-rev-guide/)（桌面端）和 [Shadowrocket](/tutorials/shadowrocket-subscription-guide/)（iOS）会省心很多。当你对分流规则、多平台统一配置或 VLESS Reality / Hysteria 2 等现代协议有进阶掌控需求时，再切入 sing-box 会更加顺手。

### Q2：sing-box 启动提示某字段已废弃（deprecated）或报错无法启动怎么办？
这是最常见的跨版本配置不兼容问题。请先运行 `sing-box version` 查看当前内核版本号，再根据报错日志中的字段名（例如旧版 `geoip` 需改为 `rule_set`，旧版 `dns` 出站需改为 `action: "hijack-dns"`）更新为新版对应写法，并用 `sing-box check -c config.json` 验证通过后再启动。

### Q3：iOS 上的官方 SFI 客户端为什么偶尔会在锁屏后断开？
绝大多数情况是触发了 iOS 对 Network Extension 的内存限制（OOM）。排查重点包括：精简 `rule_set` 数量、移除未使用的冗余规则集、避免引入超大体积的非二进制规则文件，并将 `log.level` 调至 `warn` 或 `error`。

### Q4：同一份 sing-box 配置文件可以直接从 Windows 复制到 macOS 或 Linux 使用吗？
核心的 `dns`、`outbounds` 与 `route` 部分完全通用，通常只需微调 `inbounds` 中的 TUN 网卡名称或权限方式（例如 macOS 上 `interface_name` 需符合 `utun` 命名规范，通常留空让系统自动分配即可），以及调整与平台相关的进程名规则。

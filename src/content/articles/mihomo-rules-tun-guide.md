---
title: "Mihomo VPN规则与TUN模式教程：分流策略组、Fake-IP与系统服务详解"
description: "深入解析 Mihomo（原 Clash.Meta）内核的策略组设计、规则优先级、Fake-IP 与 Redir-Host 机制差异，以及 TUN 虚拟网卡与系统服务完整 YAML 配置与避坑指南。"
category: "客户端教程"
isPillar: false
isHowTo: true
publishedDate: "2026-12-10"
updatedDate: "2026-12-10"
keywords:
  - "Mihomo配置教程"
  - "Mihomo TUN模式"
  - "Mihomo分流规则"
  - "Fake-IP详解"
  - "Clash Meta规则配置"
relatedSlugs:
  - "clash-verge-rev-guide"
  - "sing-box-client-guide"
  - "hk-jp-sg-us-vpn-nodes-guide"
  - "vpn-evening-peak-slow-troubleshooting"
order: 16
---

无论你使用的是桌面端的 [Clash Verge Rev](/tutorials/clash-verge-rev-guide/)、Sparkle，还是在 Linux 路由器或服务器上直接运行命令行内核，底层真正负责流量调度、DNS 解析与虚拟网卡接管的核心引擎，绝大多数都是 **Mihomo（原 Clash.Meta）**。很多用户停留在“导入订阅—点开开关”的初级阶段，一旦遇到公司内网打不开、AI 网站误走香港节点、国内 App 加载缓慢，或者开启 TUN 模式后出现 DNS 泄漏与断流，就不知道从何下手。

掌握 Mihomo 的策略组逻辑、规则匹配顺序、DNS 增强模式（Fake-IP）以及 TUN 虚拟网卡配置，不仅能彻底解决上述顽疾，还能让你在同一份订阅下精准控制每一类应用的出口地区。本文提供可直接参考的 YAML 结构范例与排障清单，帮助你从“能连上”进阶到“稳而准”。如需对比其他客户端生态，可访问 [客户端配置导航](/clients/) 或查看 [故障排查中心](/troubleshooting/)。

## 一、Mihomo 策略组核心类型与设计逻辑

策略组（`proxy-groups`）是 Mihomo 实现精细分流的骨架。不同策略组类型决定了流量在多个节点之间如何选择与切换，选错类型往往是会话频繁中断的元凶。

| 策略组类型 | 工作机制说明 | 典型适用场景 | 避坑提醒 |
| :--- | :--- | :--- | :--- |
| `select`（手动选择） | 完全由用户手动指定出口节点或子策略组 | AI 专用分组、流媒体固定地区、日常主出口 | 最稳妥，不会在后台擅自切换 IP 触发风控 |
| `url-test`（自动测速） | 定时向目标 URL 发请求，自动切换到延迟最低节点 | 通用网页浏览、对出口 IP 变动不敏感的日常分组 | 切勿用于 AI 工具或网银，且 `tolerance` 不宜设得过小 |
| `fallback`（故障转移） | 按列表顺序优先使用第一个可用节点，仅在不可用时切换 | 需要优先固定主力节点、同时保留自动容灾的场景 | 节点顺序非常关键，需把最稳的节点放在最前面 |
| `load-balance`（负载均衡） | 按散列策略将请求分散到组内多个节点 | 多线程下载或分散单节点带宽压力 | 务必配合 `consistent-hashing`，否则同一网站多 IP 易掉登录 |

### 推荐的分层策略组结构

对于大多数同时有日常浏览、海外 AI 工具和开发需求的用户，建议将策略组拆分为至少三层：
- **业务入口层**：例如 `日常代理`、`AI服务`、`流媒体`、`开发与镜像`，均采用 `select` 类型，方便随时按需指定地区。
- **地区集合层**：例如 `香港节点`、`日本节点`、`新加坡节点`、`美国节点`，通过正则过滤自动归类，内部可使用 `url-test`（设置合理的 `tolerance` 如 `50` 毫秒）或 `fallback`。
- **兜底规则层**：`漏网之鱼（Final）`，默认指向 `日常代理` 或 `DIRECT`，确保未命中的长尾域名有明确去向。

各地区节点在不同业务中的适配规律，可结合 [香港、日本、新加坡和美国 VPN 节点选择指南](/tutorials/hk-jp-sg-us-vpn-nodes-guide/) 一起规划。

## 二、规则匹配顺序与现代 Rule-Set 用法

Mihomo 在收到一条连接请求时，会严格按照 `rules` 列表**从上到下逐条匹配**，一旦命中某条规则就立即执行对应策略，不再继续向下检查。因此，规则排序的基本原则是：**精准规则在前、局域网与直连修正居中、大类规则集在后、兜底 `MATCH` 在最后**。

在现代 Mihomo 配置中，官方推荐使用二进制格式的 `.mrs` 规则集（`rule-providers`），相比早期动辄数万行的纯文本规则，加载速度更快且内存占用更低。

```yaml
# Mihomo 规则提供者（rule-providers）与分流顺序示例
rule-providers:
  private_domain:
    type: http
    behavior: domain
    format: mrs
    interval: 86400
    url: "https://example.com/rules/private.mrs"
    path: ./ruleset/private.mrs

  ai_domain:
    type: http
    behavior: domain
    format: mrs
    interval: 86400
    url: "https://example.com/rules/ai.mrs"
    path: ./ruleset/ai.mrs

  cn_domain:
    type: http
    behavior: domain
    format: mrs
    interval: 86400
    url: "https://example.com/rules/cn.mrs"
    path: ./ruleset/cn.mrs

  cn_ip:
    type: http
    behavior: ipcidr
    format: mrs
    interval: 86400
    url: "https://example.com/rules/cn_ip.mrs"
    path: ./ruleset/cn_ip.mrs

rules:
  # 1. 局域网与私有地址优先直连
  - RULE-SET,private_domain,DIRECT
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve

  # 2. 自定义高优先级业务分流
  - DOMAIN-SUFFIX,openai.com,AI服务
  - DOMAIN-SUFFIX,claude.ai,AI服务
  - RULE-SET,ai_domain,AI服务

  # 3. 国内域名与国内 IP 直连
  - RULE-SET,cn_domain,DIRECT
  - RULE-SET,cn_ip,DIRECT

  # 4. 兜底规则
  - MATCH,日常代理
```

### 规则编写中的两个关键细节

1. **善用 `no-resolve` 参数**：当你在配置前段写入 `IP-CIDR` 或 `GEOIP` 规则时，如果不加 `no-resolve`，内核为了判断目标域名对应的 IP 是否命中该规则，会强制先在本地发起一次 DNS 解析，这不仅拖慢速度，还可能在 Fake-IP 模式下造成解析泄露。对于放在靠前位置的私有网段或特定 IP 规则，务必加上 `no-resolve`；而放在末尾用于兜底分流的 `cn_ip`，则通常保留解析以便准确识别未收录的国内新域名。
2. **慎用进程名规则（`PROCESS-NAME`）**：按进程名分流在桌面端很方便（如指定某个下载器直连），但会略微增加内核查询系统进程表的开销；如果不需要按程序分流，可将 `find-process-mode` 保持在 `strict` 或 `off`。

## 三、DNS 分流与 Fake-IP 机制深度解析

开启 TUN 模式后，本机几乎所有程序的 DNS 请求都会交由 Mihomo 内置 DNS 模块处理。理解 `fake-ip` 与 `redir-host` 两种增强模式的差异，是解决“网页打开慢”“内网域名解析失败”“游戏联机异常”的核心。

| 对比维度 | `fake-ip` 模式（默认推荐） | `redir-host` 模式 |
| :--- | :--- | :--- |
| 返回给应用的地址 | 立即返回 `198.18.0.0/15` 保留段内的虚拟 IP | 先等待上游真实 DNS 解析完成，再返回真实 IP |
| 首屏建连速度 | 几乎零等待，海外域名免去本地预解析耗时 | 需等待 DNS 往返，上游超时会直接拖慢首屏 |
| 防止本地 DNS 污染 | 天然免疫，海外域名交由远端节点直接解析 | 依赖高质量海外加密 DNS，配置不当易受污染 |
| 内网与特殊软件兼容 | 部分依赖真实 IP 校验的应用（如部分网银、企业客户端、STUN 联机）需加入过滤列表 | 直接返回真实 IP，对校验 IP 的软件兼容性较好 |

### 实用的 Mihomo DNS 与 Fake-IP 配置范例

```yaml
dns:
  enable: true
  listen: 0.0.0.0:1053
  ipv6: false
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  # 将不适合返回虚拟 IP 的域名排除，直接返回真实 IP
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "localhost.ptlogin2.qq.com"
    - "+.stun.*.*"
    - "+.stun.*.*.*"
    - "time.*.com"
    - "ntp.*.com"
    - "+.msftconnecttest.com"
    - "+.msftncsi.com"
  # 用于解析下方 DoH/DoT 域名的纯 IP 上游
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  # 默认解析国内域名的加密 DNS
  nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query
  # 仅解析代理节点服务器自身域名，防止循环依赖
  proxy-server-nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query
```

**为什么必须配置 `fake-ip-filter`？**
例如 Windows 系统自带的网络连通性探测域名（`msftconnecttest.com`）、NTP 时间同步域名、局域网设备 `.local` 域名以及部分实时音视频或游戏联机所需的 STUN 服务器，如果收到的是 `198.18.x.x` 虚拟地址，系统可能会误判为“无 Internet 访问”或导致 P2P 联机失败。把这些特征域名放进 `fake-ip-filter`，就能同时享受 Fake-IP 的极速响应与良好的系统兼容性。

## 四、TUN 虚拟网卡与系统服务部署步骤

TUN 模式通过在操作系统中创建一块虚拟网卡并接管默认路由，把所有 TCP/UDP 数据包送入 Mihomo 内核。以下是一份标准且稳健的 `tun` 配置段：

```yaml
tun:
  enable: true
  stack: mixed          # 推荐 mixed（TCP 走 system，UDP 走 gvisor），兼顾性能与兼容
  dns-hijack:
    - "any:53"
    - "tcp://any:53"
  auto-route: true      # 自动配置系统路由表接管流量
  auto-detect-interface: true  # 自动识别物理出口网卡，防止回环
  strict-route: true    # 严格路由，减少多网卡环境下的流量泄露
```

### 桌面端与服务模式实操步骤清单

1. **确认权限与服务模式**：
   - 在 Windows 上使用图形客户端（如 Clash Verge Rev）时，先在设置页安装并启动 **Service Mode（服务模式）**，确保内核以系统权限运行，否则无法创建 Wintun 虚拟网卡或写入系统路由表。
   - 在 macOS 上开启 TUN 模式时，按系统弹窗提示授权管理员权限，允许安装特权辅助组件。
2. **核对 `stack` 参数选择**：
   - `system`：依赖操作系统原生协议栈，吞吐开销小，但在部分 Windows 环境下偶发兼容性问题。
   - `gvisor`：完全用户态协议栈，兼容性好、不易受系统防火墙干扰，但高并发下 CPU 占用略高。
   - `mixed`：Mihomo 推荐的平衡方案，TCP 走 `system` 保证吞吐，UDP 走 `gvisor` 保证稳定。
3. **验证 DNS 劫持是否生效**：开启 TUN 后，在终端执行一次 `nslookup openai.com`（未放行过滤的情况下），如果返回的 IP 落在 `198.18.x.x` 网段内，说明 `dns-hijack` 与 Fake-IP 均已正常接管；如果返回了真实 IP 或超时，请检查本地网卡是否被其他软件锁定了固定 DNS。
4. **排查多虚拟网卡与企业 VPN 冲突**：如果你在工作电脑上同时使用公司内网 VPN（如 OpenVPN、WireGuard、Cisco AnyConnect），开启 `strict-route: true` 可能导致内网路由被覆盖。此时应将 `strict-route` 设为 `false`，或将公司内网网段与域名明确加入 `DIRECT` 与 `fake-ip-filter`，必要时切回普通系统代理模式。

### 5. 针对开发与容器环境的路由隔离要点

许多工程师在开启 Mihomo TUN 模式后，会发现本地 Docker 容器、WSL2 子系统或虚拟机访问宿主机服务出现异常，或者容器内部拉取镜像时找不到正确出口。这类问题通常源于虚拟网桥网段与默认路由表之间的优先级冲突。实操中有两条稳妥的解决思路：

- **显式放行容器与本地开发网段**：将 Docker 默认网桥网段（如 `172.17.0.0/16`）、局域网开发测试服务器网段以及本地回环地址全部放在 `rules` 顶部设为 `DIRECT` 且附加 `no-resolve`，同时在 TUN 配置中视情况通过 `route-exclude-address` 排除特定内网段，避免内核接管本机容器通信。
- **区分宿主机命令行与容器内代理**：在 Windows 的 WSL2 环境下，若发现开启 TUN 后 WSL2 内网络超时，可以先检查 Windows 防火墙是否放行了虚拟网卡入站规则，或者改用“开启允许局域网连接 + 在 WSL2 内配置宿主机混合代理端口”的方式实现更可控的流量隔离。

## 五、Mihomo 进阶调优与常见排障要点

如果你在配置完规则和 TUN 后仍遇到晚高峰变慢或局部打不开，可以结合以下四点快速定位：

1. **善用内置连接面板排查命中规则**：不要盲猜为什么某个网站打不开。直接打开客户端的“连接（Connections）”页面，搜索目标域名，一眼就能看到它实际走了哪条规则、解析到了什么目标以及当前使用的出口节点。如果发现某个海外网站意外命中了 `DIRECT`，说明该域名尚未被海外规则集收录或误被国内规则覆盖，只需在顶部追加一条显式域名规则即可立即修正。
2. **注意 DNS 嗅探（Sniffer）功能**：部分客户端、命令行程序或容器应用会先自行解析再直接通过 IP 发起连接，导致基于域名的分流规则失效。在 Mihomo 中开启 `sniffer` 模块并启用 HTTP 与 TLS 嗅探，内核就能从 TLS 握手的 SNI 字段和 HTTP 请求的 Host 头部还原出真实域名，从而让精准的域名分流规则重新生效。
3. **定期核查上游 DNS 可达性与缓存状态**：如果在某一时段突然出现大量域名解析超时，但直连 IP 依然通畅，很可能是配置的某一个公共加密 DNS 上游出现临时波动。建议在 `nameserver` 中配置至少两个不同服务商的国内加密 DNS 作为互备，并在修改配置后通过内核控制面板手动清理一次 DNS 缓存与 Fake-IP 映射表。
4. **区分配置问题与底层线路瓶颈**：如果日志中没有任何规则报错、DNS 解析也瞬间完成，但晚高峰依然出现持续高丢包或断流，那么瓶颈往往在节点负载或运营商国际出口。此时可按 [VPN 晚高峰速度慢排查指南](/tutorials/vpn-evening-peak-slow-troubleshooting/) 定位链路，或前往 [VPN节点与线路专题](/vpn-nodes/) 与 [VPN推荐榜](/vpn-ranking/) 了解更适合自己宽带的线路架构。

## 常见问题（FAQ）

### Q1：开启 Mihomo 的 TUN 模式后，公司内网网站或局域网打印机连不上了怎么办？
这通常是因为内网域名被 Fake-IP 接管，或者内网网段没有在规则顶部放行。解决方法是将公司内网域名后缀（如 `*.corp.local`）加入 `dns.fake-ip-filter`，同时在 `rules` 最顶部添加内网网段的 `IP-CIDR,...,DIRECT,no-resolve` 规则，必要时关闭 `strict-route`。

### Q2：配置里同时开了 `ipv6: false`，会不会影响日常使用？
对于绝大多数国内家庭宽带与海外节点环境，将 Mihomo 的 `dns.ipv6` 设为 `false` 反而能避免大量因本地支持 IPv6 但代理节点不支持 IPv6 导致的连接回退超时与流量泄漏问题。除非你明确需要访问纯 IPv6 站点且确认节点完整支持 IPv6，否则建议保持关闭。

### Q3：`rule-providers` 中的规则集一直下载失败导致内核启动报错怎么办？
内核启动时如果本地缓存目录里还没有对应的 `.mrs` 规则文件，且规则集托管 URL 无法在当前网络直连下载，就会报错。解决方法是先通过可直连的镜像源下载规则集，或在客户端中先启用基础配置联网后再刷新规则集缓存。

### Q4：Mihomo 和 sing-box 应该选哪一个内核？
两者都是目前主流的现代代理内核。如果你习惯使用 Clash 生态的订阅链接、可视化策略组界面（如 Clash Verge Rev），Mihomo 的开箱即用体验与社区规则生态非常成熟；如果你更偏好统一的 JSON 配置结构、多平台原生客户端或深度自定义路由，可以进一步了解 [sing-box VPN 客户端使用指南](/tutorials/sing-box-client-guide/)。

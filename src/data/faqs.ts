export interface FaqItem {
  id: string;
  category:
    | 'VPN基础知识'
    | 'VPN推荐与选择'
    | 'VPN机场品牌'
    | 'VPN套餐价格'
    | 'VPN节点与线路'
    | 'AI与流媒体'
    | 'Clash客户端'
    | 'VPN故障排查';
  question: string;
  answer: string;
  featured?: boolean;
  tags?: string[];
}

export const FAQ_CATEGORIES: FaqItem['category'][] = [
  'VPN基础知识',
  'VPN推荐与选择',
  'VPN机场品牌',
  'VPN套餐价格',
  'VPN节点与线路',
  'AI与流媒体',
  'Clash客户端',
  'VPN故障排查',
];

export const FAQS: FaqItem[] = [
  // 1. VPN基础知识 (6)
  {
    id: 'basic-1',
    category: 'VPN基础知识',
    featured: true,
    question: 'VPN推荐榜里的“VPN机场”和传统 VPN 软件有什么区别？',
    answer:
      '传统商业 VPN 通常提供封闭的官方客户端，使用 OpenVPN 或 WireGuard 协议并按月/年计费；而中文语境下的“VPN机场”指基于 Shadowsocks、Trojan、VLESS、Hysteria 2 等代理协议、通过订阅链接导入 Clash Verge Rev、Shadowrocket、sing-box 等开源/通用客户端的网络节点服务，通常支持按流量分流规则与多地区专线切换。',
  },
  {
    id: 'basic-2',
    category: 'VPN基础知识',
    question: '什么是代理订阅链接（Subscription URL）？',
    answer:
      '订阅链接是服务商提供的一段加密 URL，客户端拉取后会自动解析所有节点的服务器地址、端口、加密协议与分流策略。当服务商更新节点 IP 或端口时，用户只需在客户端点击“更新订阅”即可同步，无需逐条手动配置。',
  },
  {
    id: 'basic-3',
    category: 'VPN基础知识',
    question: '全局模式、规则模式（Rule）和直连模式有什么区别？',
    answer:
      '规则模式（Rule）最适合日常使用：国内网站与常用 App 自动直连，海外站点与 AI 服务才走代理节点，既省流量又不拖慢国内网速；全局模式（Global）会让所有流量经过代理节点，适合排查特定应用分流失效；直连模式（Direct）则暂停所有代理转发。',
  },
  {
    id: 'basic-4',
    category: 'VPN基础知识',
    question: '系统代理和 TUN 模式（虚拟网卡模式）有什么不同？',
    answer:
      '系统代理仅接管遵循操作系统 HTTP/SOCKS 代理设置的软件（如主流浏览器），部分命令行终端、游戏客户端或 UWP 应用会绕过系统代理；TUN 模式通过创建系统级虚拟网卡接管几乎全部 TCP/UDP 流量，兼容性更强，适合开发者终端与全局应用接管。',
  },
  {
    id: 'basic-5',
    category: 'VPN基础知识',
    question: 'Shadowsocks、Trojan、VLESS 和 Hysteria 2 协议该怎么理解？',
    answer:
      'Shadowsocks 是轻量经典的加密代理协议；Trojan 依托标准 TLS 伪装成常规 HTTPS 流量；VLESS 是新一代精简协议，常配合 XTLS/REALITY 降低特征识别风险；Hysteria 2 基于 QUIC/UDP 传输，在丢包率较高的跨境链路下具有更强的抗丢包吞吐能力。',
  },
  {
    id: 'basic-6',
    category: 'VPN基础知识',
    question: '使用 VPN 节点需要自己购买海外服务器吗？',
    answer:
      '不需要。选择机场订阅服务后，节点服务器、国内入口中转及 IPLC/IEPL 专线维护均由服务商统一管理，用户只需在电脑或手机上安装对应客户端并导入订阅链接即可使用。',
  },

  // 2. VPN推荐与选择 (6)
  {
    id: 'choose-1',
    category: 'VPN推荐与选择',
    featured: true,
    question: '2026–2027 VPN推荐榜的展示顺序代表客观实测性能第一名吗？',
    answer:
      '不代表。VPNRank 明确区分“编辑推荐展示顺序”与“独立实测性能排名”。首页与榜单中的 12 家品牌顺序为统一编辑推荐序列（前三重点展示边缘节点、极连云、光年梯），在缺乏公开可复现测速样本前，本站绝不虚构 9.8 分等主观评分或速度排名。',
  },
  {
    id: 'choose-2',
    category: 'VPN推荐与选择',
    featured: true,
    question: '新手第一次买 VPN 机场，应该先买月付还是直接买年付？',
    answer:
      '强烈建议先从月付入门档开始验证。不同省份的电信、联通、移动宽带与同一条线路的匹配度差异明显，先花 15–25 元买一个月测试晚高峰 20:00–23:00 的实际表现、常用工具连通性与设备兼容性，确认满意后再考虑季付或年付。',
  },
  {
    id: 'choose-3',
    category: 'VPN推荐与选择',
    question: '如何判断一个 VPN 服务是否适合长期办公使用？',
    answer:
      '重点核对四项指标：是否具备清晰的线路架构说明（如 IPLC/IEPL 或多地 BGP 冗余）、套餐价格与倍率是否透明、是否支持标准 Clash/Shadowrocket/sing-box 通用订阅格式（不强制绑定闭源软件）、以及工单与公告通道是否正常可达。',
  },
  {
    id: 'choose-4',
    category: 'VPN推荐与选择',
    question: '预算在 15–25 元/月之间，有哪些可重点关注的品牌？',
    answer:
      '按目前收录的参考资料，月付 15 元档包括快狸（50GB）与可信云（60GB）；18 元档包括极连云（100GB，1x）与光年梯（110GB，1x）；22–25 元档包括边缘节点（¥22/120GB，1x）、速界（¥25/150GB）及云界线/大佬云/环球梯/闪电鼠/榴莲云/神行加速（¥22–¥24 原价参考）。',
  },
  {
    id: 'choose-5',
    category: 'VPN推荐与选择',
    question: '经常出差或手机电脑同时使用，挑选时要注意什么？',
    answer:
      '需要关注两点：一是同时在线设备数/IP 限制条款，避免手机、笔记本、平板同时在线触发风控；二是移动网络（5G/4G）与 Wi-Fi 切换时的断线重连表现，客户端建议开启自动测速策略组。',
  },
  {
    id: 'choose-6',
    category: 'VPN推荐与选择',
    question: '为什么建议重度办公用户准备两条不同线路架构的订阅？',
    answer:
      '任何单一机房或跨境海缆都可能遇到临时割接、维护或晚高峰拥塞。采用“主用 IPLC/IEPL 月付 + 备用小流量年付或一次性不限时包”的双线路方案，可以在主线路波动时秒级切换，保障远程会议和业务不中断。',
  },

  // 3. VPN机场品牌 (5)
  {
    id: 'brand-1',
    category: 'VPN机场品牌',
    featured: true,
    question: 'VPNRank 收录的 12 家品牌资料为什么部分标有“待核验”或“资料冲突”？',
    answer:
      '因为参考站点在不同日期记录的价格、限时年付活动或折扣口径可能发生变化（例如边缘节点存在 ¥89 与 ¥98 两种年付历史记录）。VPNRank 严格执行四级状态标注（已核实、参考资料、待核验、资料冲突），绝不为了页面完整而编造参数或混用历史价格。',
  },
  {
    id: 'brand-2',
    category: 'VPN机场品牌',
    question: '边缘节点 EdgeNova、极连云 JiLianYun 和光年梯 Lightyear 有哪些核心差异？',
    answer:
      '三者均以 IPLC 专线为核心特色：边缘节点参考月付 ¥22（120GB/1x）定位全线 IPLC；极连云结合多站 BGP 中转，月付 ¥18（100GB）起并覆盖至 1TB/月及 600GB 一次性包；光年梯主打全程物理专线，月付 ¥18（110GB）起、限时年付 ¥89，且提供 ¥680 独享私人专线选项。',
  },
  {
    id: 'brand-3',
    category: 'VPN机场品牌',
    question: '7–12 号品牌（云界线、大佬云、环球梯、闪电鼠、榴莲云、神行加速）为什么未显示每 GB 成本？',
    answer:
      '这 6 家品牌目前已确认月付原价参考（¥22–¥24）与参考优惠码，但具体月度流量配额仍标注为“以官网实时档位为准”。按照 VPNRank 计算规范，缺失确切流量数据时严禁估算或显示每 GB 单价。',
  },
  {
    id: 'brand-4',
    category: 'VPN机场品牌',
    question: '品牌优惠码失效怎么办？',
    answer:
      '优惠码具有活动时效性与适用套餐限制（部分码仅限新用户或特定月/年付档位）。页面标注的优惠码均为参考记录，下单时请在官网结算页输入测试，以结算页最终显示的实付金额为准。',
  },
  {
    id: 'brand-5',
    category: 'VPN机场品牌',
    question: '如果发现某个品牌的价格、流量或协议与官网最新信息不一致，如何反馈？',
    answer:
      '欢迎通过本站“联系与内容纠错”页面提交品牌名称、具体字段及核验日期，编辑团队核实后将第一时间更新品牌数据库与更新日志。',
  },

  // 4. VPN套餐价格 (6)
  {
    id: 'price-1',
    category: 'VPN套餐价格',
    featured: true,
    question: 'VPN 套餐的每 GB 成本怎么计算才准确？',
    answer:
      '月付套餐用“月付价格 ÷ 月度流量”；年付套餐先算“月均成本 = 年付总价 ÷ 12”，再用“月均成本 ÷ 每月重置流量”；一次性套餐则直接用“一次性总价 ÷ 总流量”。如果常用节点存在 1.5x 或 2x 倍率，还需将有效流量除以倍率后再算真实每 GB 成本。',
  },
  {
    id: 'price-2',
    category: 'VPN套餐价格',
    question: '一次性不限时流量包和按月重置套餐有什么本质区别？',
    answer:
      '按月重置套餐每 30 天清零并重新发放配额，适合每月消耗稳定的高频用户；一次性流量包没有月度清零限制（或有效期很长），用完即止，非常适合低频查资料、偶尔使用或作为第二条应急备用线路，切勿将一次性总流量误算为每月重置流量。',
  },
  {
    id: 'price-3',
    category: 'VPN套餐价格',
    featured: true,
    question: 'VPN 流量倍率 1x、1.5x、2x 是什么意思？',
    answer:
      '流量倍率决定了消耗 1GB 实际网络数据时扣除的套餐配额。1x 倍率按 1:1 扣除；2x 倍率下实际下载 1GB 文件会扣除 2GB 套餐流量；0.5x 低倍率节点则只扣除 0.5GB。比较套餐性价比时必须把常用节点倍率折算进去。',
  },
  {
    id: 'price-4',
    category: 'VPN套餐价格',
    question: '为什么有些低价年付折合每月不到 10 元，选购时需要注意什么？',
    answer:
      '轻量年付（如 ¥89/年 50GB/月或 ¥96/年 60GB/月）通常面向轻度查资料用户，每月流量上限较低且预付周期长。购买前需确认自己的月均流量是否够用，并了解平台是否支持周期内升档补差价。',
  },
  {
    id: 'price-5',
    category: 'VPN套餐价格',
    question: '我每月大概需要多少 GB 的 VPN 流量？',
    answer:
      '仅查文档、收发邮件、使用 ChatGPT 等文字 AI 工具，每月 30–60GB 通常绰绰有余；若每天观看 1–2 小时 1080P YouTube 或常规远程办公，建议 100–200GB/月；若高频观看 4K 流媒体或频繁同步大文件，建议选择 300GB–1TB/月档位。',
  },
  {
    id: 'price-6',
    category: 'VPN套餐价格',
    question: '结算时实付金额和标价略有出入是什么原因？',
    answer:
      '部分支付通道会收取 1%–5% 的第三方网关手续费，或涉及外币汇率换算。付款前请以最终收银台显示的实付总额为准。',
  },

  // 5. VPN节点与线路 (6)
  {
    id: 'node-1',
    category: 'VPN节点与线路',
    featured: true,
    question: 'IPLC 和 IEPL 专线有什么区别？',
    answer:
      '两者都属于不经过普通公网国际出口、直连跨境传输的高等级内网专线。IPLC（国际专线电路）多基于 SDH/OTN 等传统点对点电路架构，延迟稳定；IEPL（国际以太网专线）基于以太网二层封装，带宽弹性更高、部署更灵活。在实际体验上，两者晚高峰抗拥塞能力通常均优于普通公网直连。',
  },
  {
    id: 'node-2',
    category: 'VPN节点与线路',
    question: '什么是 BGP 中转线路？它和专线有什么关系？',
    answer:
      'BGP 中转指在国内部署多线 BGP（同时接入电信、联通、移动）入口机房，用户先就近接入国内机房，再由机房转发至海外落地节点。许多高质量方案采用“国内多地 BGP 入口 + IPLC/IEPL 跨境专线 + 海外落地”的组合架构，兼顾三网接入速度与跨境稳定性。',
  },
  {
    id: 'node-3',
    category: 'VPN节点与线路',
    question: '香港、日本、新加坡和美国 VPN 节点分别适合什么场景？',
    answer:
      '香港节点地理距离最近、延迟通常最低，适合日常网页、即时通讯与亚太办公；日本与新加坡节点延迟适中且带宽充裕，常用于 AI 工具与亚太流媒体；美国节点延迟相对偏高，但在美区 AI 服务、美区流媒体片库与北美业务访问方面不可替代。',
  },
  {
    id: 'node-4',
    category: 'VPN节点与线路',
    question: '什么是节点延迟（RTT）、丢包率与抖动（Jitter）？',
    answer:
      '延迟（ms）是数据包往返一次的时间，影响网页首屏响应和交互跟手度；丢包率是传输中丢失的数据包比例，哪怕 2%–5% 的丢包也会导致 TCP 速度断崖式下跌；抖动是延迟波动幅度，抖动过大会让语音/视频会议频繁卡顿。',
  },
  {
    id: 'node-5',
    category: 'VPN节点与线路',
    question: '为什么客户端里测出的 Ping 值很低，但实际打开网页依然很慢？',
    answer:
      '因为很多客户端默认显示的是“本地到国内入口机房”的 TCP 延迟（甚至仅几十毫秒），而非端到端访问海外目标站点的真实延迟（URL-Test）。排查速度时应使用客户端的 URL-Test（HTTP 延迟测试）并观察实际下载吞吐与丢包。',
  },
  {
    id: 'node-6',
    category: 'VPN节点与线路',
    question: '晚高峰（20:00–23:00）为什么容易出现速度下降？',
    answer:
      '晚高峰是居民宽带跨境访问最集中的时段，普通公网出口容易发生国际带宽拥塞与严重丢包，部分共享入口负载也会升高。优先选择 IPLC/IEPL 专线节点或切换至日本/新加坡等负载较低的同级别节点通常能明显改善。',
  },

  // 6. AI与流媒体 (5)
  {
    id: 'ai-1',
    category: 'AI与流媒体',
    featured: true,
    question: '使用 ChatGPT、Gemini 和 Claude 应该优先选择哪些地区节点？',
    answer:
      '香港节点通常不在 OpenAI、Anthropic（Claude）及部分 Google AI 服务的支持区域内，直接连接极易触发地区不可用提示。建议在客户端中为 AI 域名单独配置策略组，优先指向日本、新加坡、台湾、美国或欧洲支持的地区节点。',
  },
  {
    id: 'ai-2',
    category: 'AI与流媒体',
    question: '为什么明明切到了美国节点，Claude 或 ChatGPT 仍然提示风控或验证码？',
    answer:
      '多人共享的数据中心出口 IP 容易被风控系统标记为高并发代理 IP。遇到频繁拦截时，可尝试切换同服务商下其他负载较低的日本、新加坡或美国节点，关闭浏览器无痕/频繁切换不同国家 IP 的习惯，保持相对固定的单一国家出口。',
  },
  {
    id: 'ai-3',
    category: 'AI与流媒体',
    question: '观看 Netflix 和 Disney+ 时，不同地区节点有什么区别？',
    answer:
      '流媒体平台会根据出口 IP 归属地展示对应区域片库（例如新加坡与香港节点中文剧集较多，日本节点动漫资源全，美国节点美剧最丰富）。如果出口 IP 被识别为非原生代理，可能仅显示自制剧或提示代理错误，需切换标注支持流媒体的节点。',
  },
  {
    id: 'ai-4',
    category: 'AI与流媒体',
    question: 'YouTube 观看 4K 视频卡顿，应该怎么排查？',
    answer:
      '先右键点击视频开启“详细统计信息（Stats for nerds）”查看 Connection Speed（连接速率），4K 60fps 通常需要持续 25–40 Mbps 以上带宽。若速率偏低，尝试切换近距离低负载节点（如香港/日本/新加坡），并检查是否开启了不必要的 QUIC 阻断或低效协议。',
  },
  {
    id: 'ai-5',
    category: 'AI与流媒体',
    question: '如何在 Clash/Mihomo 中实现“国内直连 + AI 走日本/美国 + 其余走香港”？',
    answer:
      '在支持规则分流的客户端（Clash Verge Rev / Mihomo / Shadowrocket）中，使用成熟的规则集（如区分 OpenAI、Anthropic、GoogleAI 策略组）将 AI 域名单独绑定到日/新/美节点组，将常规海外流量绑定到香港自动测速组，即可一次配置长期免手动切换。',
  },

  // 7. Clash客户端 (5)
  {
    id: 'client-1',
    category: 'Clash客户端',
    featured: true,
    question: 'Windows 和 macOS 桌面端现在推荐用哪款客户端？',
    answer:
      '主流推荐使用开源且持续维护的 Clash Verge Rev（基于 Mihomo 内核），界面清晰、支持一键导入订阅与 TUN 模式；偏好轻量与多协议灵活配置的技术用户也可选用 v2rayN（Windows）或 sing-box 生态客户端。',
  },
  {
    id: 'client-2',
    category: 'Clash客户端',
    question: 'iPhone / iPad（iOS）怎么安装 Shadowrocket（小火箭）或 Stash？',
    answer:
      'Shadowrocket 与 Stash 均在非中国大陆区 App Store 上架且为付费买断应用。需在 App Store 登录已购买该应用的外区 Apple ID 下载安装，下载完成后即可切换回常用账号，随后复制机场提供的订阅链接导入使用。',
  },
  {
    id: 'client-3',
    category: 'Clash客户端',
    question: 'Mihomo 内核和原来的 Clash 内核有什么关系？',
    answer:
      'Mihomo（原 Clash.Meta）是原版 Clash 停止维护后社区承接演进的主流开源内核，原生支持 VLESS REALITY、Hysteria 2、TUIC、sniffer 域名嗅探与更高效的规则集格式，目前 Clash Verge Rev、FlClash 等桌面/移动客户端均内置 Mihomo 内核。',
  },
  {
    id: 'client-4',
    category: 'Clash客户端',
    question: 'sing-box 适合普通新手使用吗？',
    answer:
      'sing-box 性能极佳、内存占用低且协议覆盖全，但其原生 JSON 配置文件门槛相对较高。普通用户建议配合图形化前端（如 SFI/SFA、GUI.for.SingBox 或支持自动订阅转换的客户端）使用，而非从零手写配置文件。',
  },
  {
    id: 'client-5',
    category: 'Clash客户端',
    question: '导入订阅链接时提示“下载失败”或“格式不支持”怎么处理？',
    answer:
      '首先检查本地网络是否能直接拉取该订阅域名（部分订阅域名需使用服务商提供的备用订阅地址）；其次确认复制的链接格式是否匹配当前客户端（Clash 系需 YAML 订阅，v2rayN/Shadowrocket 支持通用 Base64 订阅），切勿将登录后台网址当成订阅链接导入。',
  },

  // 8. VPN故障排查 (5)
  {
    id: 'fix-1',
    category: 'VPN故障排查',
    question: '开启 VPN 后所有网页都打不开（包括国内网站），怎么快速恢复？',
    answer:
      '第一步先关闭客户端的系统代理与 TUN 模式，确认本地宽带本身正常；第二步检查 Windows/macOS 系统网络设置中是否残留了无效的手动代理端口（如 127.0.0.1:7890）；第三步确认系统时间误差不超过 1 分钟（时间偏差会导致 TLS/VLESS/Trojan 握手全部失败）。',
  },
  {
    id: 'fix-2',
    category: 'VPN故障排查',
    question: '为什么节点有延迟数字，但浏览器打开海外网站一直转圈或报 DNS 错误？',
    answer:
      '多半是 DNS 污染或 Fake-IP 缓存异常所致。可在客户端 DNS 设置中启用 `enhanced-mode: fake-ip` 并配置可靠的 DoH/DoT 上游（如国内阿里/腾讯 DoH + 海外 Cloudflare/Google DoH），随后在终端执行 `ipconfig /flushdns`（Windows）刷新系统 DNS 缓存。',
  },
  {
    id: 'fix-3',
    category: 'VPN故障排查',
    question: 'Windows 开启 TUN 模式失败或提示权限不足怎么办？',
    answer:
      'Clash Verge Rev 开启 TUN 模式前需要先在设置中安装并启动 Service Mode（系统服务模式），或者以管理员身份运行客户端；同时检查电脑是否安装了会拦截虚拟网卡的第三方安全卫士/杀毒软件。',
  },
  {
    id: 'fix-4',
    category: 'VPN故障排查',
    question: '为什么电脑和手机共用同一个账号，有时会突然断流？',
    answer:
      '可能是触发了服务商的同时在线设备/IP 数限制，或者某个设备后台流量跑满导致风控限速，也可能是路由器旁路由与手机端形成了代理回环。检查账户剩余流量、到期时间及同时在线设备数条款即可定位。',
  },
  {
    id: 'fix-5',
    category: 'VPN故障排查',
    question: '为什么突然全部节点超时（Timeout）？',
    answer:
      '先确认套餐是否到期或流量已用尽；若账户正常，第一时间尝试“更新订阅”（服务商可能更换了入口 IP 或端口）；若订阅也无法更新，前往服务商用户中心查看公告栏或使用备用订阅域名重新拉取。',
  },
];

export const FEATURED_FAQS = FAQS.filter((f) => f.featured);

export interface NavSubItem {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavSubItem[];
}

export const MAIN_NAV: NavItem[] = [
  { label: '首页', href: '/' },
  {
    label: 'VPN推荐',
    href: '/vpn-recommend/',
    children: [
      { label: '按使用场景推荐', href: '/vpn-recommend/' },
      { label: 'VPN机场推荐', href: '/vpn-airports/' },
      { label: 'VPN梯子推荐', href: '/vpn-ladders/' },
      { label: '稳定VPN推荐', href: '/vpn/stable/' },
      { label: '高速VPN推荐', href: '/vpn/high-speed/' },
      { label: '高性价比VPN', href: '/vpn/value/' },
      { label: '低价便宜VPN', href: '/vpn/cheap/' },
    ],
  },
  { label: '综合对比', href: '/vpn-comparison/' },
  {
    label: 'VPN排行榜',
    href: '/vpn-ranking/',
    children: [
      { label: '2026–2027 综合排行榜', href: '/vpn-ranking/' },
      { label: 'IPLC 专线榜', href: '/vpn/iplc/' },
      { label: 'IEPL 专线榜', href: '/vpn/iepl/' },
      { label: '月付 VPN 榜', href: '/vpn/monthly/' },
      { label: '年付 VPN 榜', href: '/vpn/annual/' },
    ],
  },
  {
    label: 'VPN测评',
    href: '/brands/',
    children: [
      { label: '12家品牌数据库', href: '/brands/' },
      { label: '01 边缘节点 EdgeNova', href: '/brands/edgenova/' },
      { label: '02 极连云 JiLianYun', href: '/brands/jilianyun/' },
      { label: '03 光年梯 Lightyear', href: '/brands/lightyear/' },
      { label: '04 速界 SpeedWorld', href: '/brands/speedworld/' },
      { label: '05 快狸 KuaiLi', href: '/brands/kuaili/' },
      { label: '06 可信云 Kosing Cloud', href: '/brands/kosing/' },
    ],
  },
  { label: '套餐对比', href: '/vpn-plans/' },
  {
    label: 'VPN节点',
    href: '/vpn-nodes/',
    children: [
      { label: '香港 VPN 节点', href: '/vpn-nodes/#hk' },
      { label: '日本 VPN 节点', href: '/vpn-nodes/#jp' },
      { label: '新加坡 VPN 节点', href: '/vpn-nodes/#sg' },
      { label: '美国 VPN 节点', href: '/vpn-nodes/#us' },
      { label: '延迟与稳定性解析', href: '/vpn-nodes/#latency' },
    ],
  },
  {
    label: '客户端',
    href: '/clients/',
    children: [
      { label: '全部客户端指南', href: '/clients/' },
      { label: 'Clash Verge Rev', href: '/tutorials/clash-verge-rev-guide/' },
      { label: 'Mihomo (Clash.Meta)', href: '/tutorials/mihomo-rules-tun-guide/' },
      { label: 'Shadowrocket 小火箭', href: '/tutorials/shadowrocket-subscription-guide/' },
      { label: 'sing-box', href: '/tutorials/sing-box-client-guide/' },
      { label: 'v2rayN', href: '/tutorials/v2rayn-subscription-guide/' },
    ],
  },
  {
    label: 'VPN知识',
    href: '/knowledge/',
    children: [
      { label: '知识库总览', href: '/knowledge/' },
      { label: '24 篇原创教程', href: '/tutorials/' },
      { label: 'VPN 故障排查', href: '/troubleshooting/' },
    ],
  },
  { label: 'FAQ', href: '/faq/' },
];

export const QUICK_TOPIC_NAV: { label: string; href: string; tone?: 'blue' | 'mint' | 'violet' | 'pink' }[] = [
  { label: '2026–2027 VPN推荐榜', href: '/vpn-ranking/', tone: 'blue' },
  { label: '最新VPN机场', href: '/vpn-airports/', tone: 'mint' },
  { label: '稳定VPN推荐', href: '/vpn/stable/', tone: 'blue' },
  { label: '高性价比VPN', href: '/vpn/value/', tone: 'mint' },
  { label: 'IPLC专线', href: '/vpn/iplc/', tone: 'violet' },
  { label: 'IEPL专线', href: '/vpn/iepl/', tone: 'violet' },
  { label: 'VPN节点推荐', href: '/vpn-nodes/', tone: 'blue' },
  { label: 'ChatGPT VPN', href: '/tutorials/chatgpt-vpn-node-guide/', tone: 'pink' },
  { label: '流媒体VPN', href: '/tutorials/netflix-youtube-vpn-node-guide/', tone: 'pink' },
];

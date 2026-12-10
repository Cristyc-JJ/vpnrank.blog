# VPNRank 技术 SEO 与内容架构规划

## 一、站点技术栈与 SEO 基础设施
- **框架**：Astro 5 静态站点生成（SSG），零冗余前端 JS，极速首屏 LCP。
- **站内搜索**：Pagefind 静态全文索引（构建后自动生成 `dist/pagefind/`，支持中文分词与即时筛选）。
- **结构化数据（JSON-LD）**：
  - 全站：`Organization` + `WebSite`（含 `SearchAction`）
  - 内页：`BreadcrumbList`
  - 榜单与目录页：`ItemList`
  - 深度文章页：`Article`
  - 客户端操作教程页：`HowTo`（仅用于真实步骤页）
  - FAQ 页面与问答区：`FAQPage`（仅对应真实可见问答）
- **搜索引擎抓取与规范化**：
  - `@astrojs/sitemap` 生成 `sitemap-index.xml` 与 `sitemap-0.xml`
  - `public/robots.txt` 明确放行并指向 `https://vpnrank.blog/sitemap-index.xml`
  - `rss.xml` 订阅源
  - 全站规范 `<link rel="canonical">`（统一小写、尾斜杠一致）
  - 自定义 `404.astro` 与 `_redirects` 规范映射

## 二、首批 24 篇原创深度文章规划
- **支柱长文（4500–6000 中文字符）**：
  1. `2026-2027-vpn-ranking-guide` — 2026–2027 VPN推荐榜完整指南
  2. `vpn-airports-12-brands-comparison` — VPN机场推荐：12家品牌与套餐全面比较
  3. `vpn-ladders-selection-guide` — VPN梯子推荐：如何选择高速稳定的网络服务
  4. `stable-vpn-lines-and-nodes` — 稳定VPN推荐：如何判断线路与节点质量
  5. `best-value-vpn-budget-comparison` — 高性价比VPN推荐：预算、流量和套餐比较
  6. `iplc-vs-iepl-vpn-lines` — IPLC与IEPL VPN线路有什么区别
- **深度专题与教程（3000–4000 中文字符）**：
  7–24. 涵盖便宜 VPN、月付 vs 年付、每 GB 成本、流量倍率、BGP 中转、延迟丢包抖动、港日新美节点选择、晚高峰排障、Clash Verge Rev、Mihomo、Shadowrocket、sing-box、v2rayN、Windows 排障、iPhone 配置、ChatGPT 节点、Gemini/Claude 出口、Netflix/YouTube 节点。

## 三、40+ 条 FAQ 知识库规划
分为 8 大类，每类 5–6 条高质量问答，共 44 条：
1. VPN 基础知识（6）
2. VPN 推荐与选择（6）
3. VPN 机场品牌（5）
4. VPN 套餐价格（6）
5. VPN 节点与线路（6）
6. AI 与流媒体（5）
7. Clash 客户端（5）
8. VPN 故障排查（5）

## 四、内容核验与合规机制
- 所有品牌字段统一附带 `status: 'confirmed' | 'reference' | 'pending' | 'conflict'`。
- 不虚构测速数字、节点总数、在线率、用户评分或解锁结论。
- 所有 12 家品牌按项目自有品牌体系管理，不附加不适用之第三方推广/佣金披露标签。

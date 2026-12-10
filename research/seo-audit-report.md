# VPNRank（vpnrank.blog）全站技术 SEO 与构建验收报告

- **审计日期**：2026-12-10
- **构建产物目录**：`dist/`
- **静态页面总数**：65 页（含首页、排行榜、套餐筛选中心、横向对比、12 家品牌独立档案页、8 大属性专题页、节点/客户端/知识库/排障/FAQ/搜索/24 篇原创文章、5 个合规页与 404 页）

## 一、核心 SEO 指标自动扫描结果

| 检查项 | 结果 | 详情 |
| :--- | :--- | :--- |
| 唯一 `<title>` | **65 / 65 通过** | 零重复、零缺失 |
| 唯一 `<meta name="description">` | **65 / 65 通过** | 零重复、零缺失 |
| 单一 `<h1>` 规范 | **65 / 65 通过** | 每页仅包含 1 个主 `<h1>` |
| `<link rel="canonical">` | **65 / 65 通过** | 全部规范为 `https://vpnrank.blog/.../` |
| 站内断链检测 | **0 断链** | 全部导航、卡片、品牌页、专题页与文章互链均指向真实页面 |
| 禁用标签排查 | **0 命中** | 无不适用之第三方推广/佣金披露标签，无虚构评分或测速数据 |

## 二、结构化数据（JSON-LD）覆盖统计

- `Organization`：65 页
- `WebSite`（含 `SearchAction`）：65 页
- `BreadcrumbList`：63 页
- `Article`：24 页（全部 24 篇原创深度文章）
- `HowTo`：8 页（全部实操步骤教程与排障文章）
- `FAQPage`：15 页（首页、排行榜、FAQ 知识库及 12 家品牌专属 FAQ）
- `ItemList`：3 页（首页、排行榜、品牌数据库）

## 三、搜索引擎抓取与静态搜索设施

- **Sitemap**：`dist/sitemap-index.xml`（183 B）+ `dist/sitemap-0.xml`（4,479 B），自动排除 `/404/`
- **Robots.txt**：`dist/robots.txt`（72 B），指向 `https://vpnrank.blog/sitemap-index.xml`
- **RSS 订阅源**：`dist/rss.xml`（13,751 B），完整输出 24 篇原创文章
- **Pagefind 索引**：`dist/pagefind/`，成功索引 65 页、26,901 词（`zh-cn`）
- **12 家品牌 Logo**：`src/assets/brands/` 与 `dist/images/brands/` 共 12 个 WebP 文件完整就位

## 四、尚未核验与冲突数据清单（持续追踪）

详见 `research/data-conflicts.csv`：
1. **边缘节点 EdgeNova**：年付限时套餐存在 ¥89 与 ¥98（45GB/月）两种历史记录；一次性套餐存在 ¥168/200GB 与 ¥100/100GB 两种记录；优惠码 `xk808` 实时折扣待核验。
2. **光年梯 Lightyear**：VLESS / Trojan / Hysteria 2 协议支持清单待核验；优惠码 `GNT80` 待核验。
3. **速界 SpeedWorld**：常规月付 ¥25（150GB）与历史活动价 ¥15 需持续区分；倍率与优惠码 `sujie888` 待核验。
4. **快狸 KuaiLi / 可信云 Kosing Cloud**：具体节点倍率与优惠码（`kl888` / `kxy80`）待核验。
5. **7–12 号品牌（云界线、大佬云、环球梯、闪电鼠、榴莲云、神行加速）**：精确月度流量配额、倍率、协议与参考优惠码 7 折实效均标注为 `pending`，未计算每 GB 成本；榴莲云原始入口为 HTTP（已核实同域名 HTTPS 返回 200，暂保留原始入口）。

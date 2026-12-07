# SEO 升级变更日志 (SEO Changelog)

## 2026-12-07 — 全站 SEO 大词入口升级工程 V3.0
- **商业链接更新**：全站 4 处极连云推广跳转链接统一替换为 `https://haozevpn02.jlyvipaff.com/#/?code=PeduYWnr`。
- **首页大词升级**：升级 `index.html` 的 Title、Meta Description、唯一 H1、导航栏、核心大词专题入口矩阵、FAQ 区块、修复知识库速查重复项，并注入 `WebSite + Organization + FAQPage` JSON-LD。
- **核心专题集群上线**：新增 `topics/index.html`、`topics/airport-recommendation.html`、`topics/streaming-ai-unlock.html`、`topics/cheap-backup-nodes.html`。
- **新 `.md` 与静态页构建**：
  - `src/content/compare/iplc-vs-iepl-vs-bgp-transit.md` → `posts/iplc-vs-iepl-vs-bgp-transit.html`
  - `src/content/wiki/chatgpt-claude-ip-risk-control.md` → `kb/chatgpt-claude-ip-risk-control.html`
- **全站 SEO/GEO/AEO 批量补齐**：为 62 个页面注入 Open Graph / Twitter Card / RSS 发现标签，为 54 个页面补齐 `BreadcrumbList` + `Article`/`TechArticle`/`CollectionPage` JSON-LD。
- **技术 SEO 基础设施**：新增 `404.html`、`sitemap.html`、`feed.xml`，升级 `robots.txt` 与 `sitemap.xml`（扩展至 63 个规范 URL）。
- **项目文档归档**：创建 `docs/seo/` 5 份核心文档与 `docs/reports/full_site_seo_upgrade_report.md`。

## 2026-12-05 — 协议横评与软路由 Wiki 扩展
- 新增 Hysteria2 vs VLESS-Reality vs Trojan 对比长文与 OpenWrt 透明代理指南，Sitemap 扩展至 56 页。

## 2026-11-26 — 友情链接生态与死链清零
- 新增 `/links/` 友情链接聚合页、补齐 3 个缺失页面与官方 `README.md`，消除全站 8 处死链。

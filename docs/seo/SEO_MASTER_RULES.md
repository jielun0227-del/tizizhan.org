# 梯子指南 (tizizhan.org) 全站 SEO 主控规范 (SEO Master Rules)

## 1. 流量架构层级规范
全站统一遵循大词入口型内容架构：
`核心行业大词 (首页 /)` → `一级专题中枢 (/topics/)` → `二级场景专题 (/topics/*.html)` → `横向对比与科普长文 (/posts/)` + `独立品牌深度评测 (/reviews/)` + `全平台客户端与风控知识库 (/kb/, /docs/)` → `商业转化页 (/coupons/, 评测页推广位)`。

## 2. 页面元数据规范 (SEO / GEO / AEO)
- **Title**：唯一、含核心目标词与品牌后缀 `| 梯子指南`，严禁多页争夺同一核心词。
- **Meta Description**：唯一、长度严格控制在 **140–165 字符**（推荐 145–160 字符），避免 Bing 简短或重复告警。
- **H1**：每页唯一 `<h1>`，精准对应当前页面核心搜索意图。
- **Canonical**：全站可索引页面 100% 配置绝对路径 `<link rel="canonical" href="https://tizizhan.org/...">`。
- **Open Graph & Twitter Card**：全站 100% 覆盖 `og:type`, `og:site_name`, `og:title`, `og:description`, `og:url`, `twitter:card`。
- **JSON-LD**：全站 100% 覆盖结构化数据（首页 `WebSite + Organization + FAQPage`，列表页 `BreadcrumbList + CollectionPage`，文章/知识库 `BreadcrumbList + Article/TechArticle`，评测页 `Product + Review`）。
- **Answer-First 原则**：新专题与重点文章开篇提供明确核心结论，并附带真实高频 FAQ 与更新时间。

## 3. 内容合规与商业披露规范
- 严禁虚构搜索量、关键词难度、排名承诺、虚假节点数或未实测数据。
- 所有含推广链接的页面区分商业展示位与客观评测结论，且推广链接使用 `rel="sponsored nofollow"`。
- `sitemap.xml` 仅包含真实存在且允许索引的规范 URL，严禁收录 `404.html` 或 `noindex` 页面。
- IndexNow 提交返回 `HTTP 200` 仅代表引擎已接收通知，不得表述为“已被 Bing 收录”。

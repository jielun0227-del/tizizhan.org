# 梯子指南项目 SEO 配置档案 (SEO Project Config)

- **站点品牌名称**：梯子指南
- **正式域名**：`https://tizizhan.org`
- **行业定位**：跨境网络加速、IPLC/IEPL 专线机场独立评测、全平台科学上网客户端教程、AI/流媒体原生解锁与网络隐私知识库
- **技术架构**：纯静态 HTML5 + CSS3 + 原生 JavaScript（配合 `src/content/compare/` 与 `src/content/wiki/` 规范 Markdown 源文件目录）
- **Git 仓库**：`https://github.com/jielun0227-del/tizizhan.org.git`（主分支 `main`）
- **索引与推送基础设施**：
  - `sitemap.xml`：63 个规范可索引 URL
  - `sitemap.html`：全站人类可读分类地图
  - `robots.txt`：放行全站内容目录，屏蔽 `/assets/` 与 `/src/`
  - `feed.xml`：标准 RSS 2.0 订阅源（28 项核心内容）
  - `404.html`：定制导航容错页（`noindex, follow`）
  - IndexNow 验证文件：`https://tizizhan.org/2e1c04c14cf74e3a9bccebb2d22326fd.txt`
  - 自动化工作流：`.github/workflows/indexnow.yml` + 本地 `submit_indexnow.ps1`
- **关键推广链接更新记录**：
  - 极连云（JiLian）最新跳转链接：`https://haozevpn02.jlyvipaff.com/#/?code=PeduYWnr`（全站 4 处已同步）
  - 快狸（KuaiLi）跳转链接：`https://aolaiyun01.kuailiaff.com/#/?code=OYKzjZdm`（优惠码 `kl888`）

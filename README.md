# 我的项目入口（Project Hub）

一个纯静态、零依赖的现代 Bento 风格个人项目导航页，用于统一收录近期做的线上站点与本机工作台。

## 已收录入口（9 个）

1. **每日成果展厅** — `https://daily-showcase-2026-12.poki-e4729b17.workers.dev/`
2. **四日成果展厅** — `https://showcase-4d-2026-12.poki-e4729b17.workers.dev/`（每 4 天自动更新，支持近 4 天/全量切换）
3. **Information Feeds** — `https://info-feeds.poki-e4729b17.workers.dev/`
4. **大富翁 · 本地工作台** — `http://127.0.0.1:5001/`
5. **汪汪队 ETF 跟踪器** — `https://etf-turnover-tracker.poki-e4729b17.workers.dev/`
6. **SafeZone Studio** — `https://safezone-studio.poki-e4729b17.workers.dev/`
7. **脚本创作工作室** — `http://127.0.0.1:5088/`
8. **AIGC Film Studio** — `https://aigc-film-studio.poki-e4729b17.workers.dev/`
9. **一周成果展厅** — `https://weekly-showcase-2026-12.poki-e4729b17.workers.dev/`

## 主要功能

- **纯静态直开**：直接双击 `index.html` 即可在浏览器打开（无后端、无构建步骤、不依赖外网 CDN）。
- **卡片全生命周期管理**：网页内直接新增、编辑、删除卡片，支持自定义分类、标签、强调色、图标、运行环境标签以及 Bento 卡片宽度（标准 1/3 宽 / 宽幅 1/2 宽）。
- **自由拖拽排序**：在「全部」视图下可直接拖动卡片重新排布顺序，结果自动保存到 `localStorage`。
- **JSON 导入 / 导出备份**：点击顶部「备份」按钮可下载/复制 JSON 配置，或导入已有 JSON（支持覆盖或去重追加合并）。
- **浅色 / 深色双主题**：默认跟随系统主题，点击右上角图标一键切换并记住偏好。
- **效率快捷键**：按 `/` 聚焦搜索框，按 `N` 快速新增卡片，按 `Esc` 关闭弹窗或清空搜索。

## 部署到 GitHub Pages

### 方式一：作为个人主页（推荐，`https://acfun233333-boop.github.io/`）
1. 在 GitHub 上新建一个公开仓库，名称设为 **`acfun233333-boop.github.io`**。
2. 将本目录内的 `index.html`、`styles.css`、`app.js` 推送到该仓库的 `main` 分支根目录。
3. 在仓库 **Settings → Pages** 中将 Source 设为 `Deploy from a branch`（`main` / `/ (root)`），等待约 1 分钟即可访问。

### 方式二：作为独立子项目仓库（如 `https://acfun233333-boop.github.io/hub/`）
1. 新建仓库（例如 `hub`），推送本目录文件到 `main` 分支。
2. 同样在 **Settings → Pages** 开启部署即可。

> **小提示**：如果你在网页里增改了大量卡片并希望同步为 GitHub Pages 上的“默认公开列表”，可以点击「备份 → 复制 JSON」，把其中的 `items` 数组替换到 `app.js` 里的 `DEFAULT_PROJECTS` 后再提交推送。

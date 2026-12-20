# 一方の笔记本

已将原 `source` 正文仓库与 `volantis-GnafiY` 主题修改合并为单个 Hexo 站点仓库，使用上游 `hexo-theme-volantis@6.8.3`。

## 目录说明

- `_config.yml`：Hexo 根配置（含 `hexo-generator-index2` 的 `notes` 分栏配置）
- `source/_data/volantis.yml`：主题个性化配置覆盖（从原 `volantis-GnafiY/_config.yml` 提取）
- `source/_data/widgets.yml`：侧边栏组件覆盖（`blogger` / `music` / `category` / `tagcloud` / `webinfo`）
- `source/_volantis/headBegin.ejs`：自定义 `window.meting_api`（解决 MetingJS 默认 API 失效问题）
- `source/_volantis/style.styl`：固定背景图防拉伸样式（覆盖 `parallax.js` 内联宽高）
- `scripts/notes-dir.js`：让 `source/_notes/` 作为独立随笔目录被 Hexo 完整处理（新建随笔直接放进 `source/_notes/` 即可，无需再写 `categories: [notes]`）
- `scripts/notes-title.js`：将 `/notes/` 页面标题设为「随笔」（无需再改 `node_modules/hexo-generator-index2`）
- `patches/hexo-theme-volantis+6.8.3.patch`：保留隐藏 `notes` 分类的模板补丁（`npm install` 后由 `patch-package` 自动应用）

## 本地启动（需 Node.js 22+ 与 Pandoc）

```bash
npm install
npm run server
```

## 首次上线前检查清单

1. **检查文章与评论**：本地 `npm run server` 确认主页、`/notes/`、分类页、文章页、图片及字体（`FiraCode`）均正常。
2. **推送并切换 GitHub Pages 分支**：
   - 将源码推送到 `GnafiY/GnafiY.github.io` 的 `main` 分支（如需保留旧历史或旧 `gh-pages` 文章，先在 GitHub 打 tag 或建 backup 分支）。
   - Actions 会使用内置 `GITHUB_TOKEN` 自动构建并部署到 `gh-pages` 分支，无需配置任何 Deploy Key。
   - 打开 `Settings → Pages`，将 **Source** 保持为 `Deploy from a branch`，分支切换为 **`gh-pages`**、目录 **`/ (root)`**。
3. **写新文章**：

```bash
npx hexo new "文章标题"
```

## 清理说明

相比原 `source/`（97MB），已移除经确认均有 `.webp` 替代且无引用的冗余原图（`interspeech2024/png/`、`cover1~8.png`、`author.png`），以及 `auto-update.sh`，并修复了 `网站建设与维护纪实.md` 中 `/img/problem20210928.png` 的路径错误。原三个仓库均未改动，可保留作备份。

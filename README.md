# LIOS Website

LIOS 项目网站和文档。使用 Astro 5、Astro Starlight、TypeScript 和 MDX 构建。

- 站点：<https://zaihangzhizhou.github.io/lios-website/>
- 主项目：<https://github.com/zaihangzhizhou/LIOS>

## 本地开发

需要 Node.js 22+ 和 pnpm 12。

```bash
pnpm install
pnpm dev
```

本地开发地址为 `http://localhost:4321/lios-website/`。

## 构建检查

```bash
pnpm check
pnpm build
pnpm format:check
```

`pnpm build` 会先运行 `astro check`，构建结果在 `dist/`。

## 部署

推送到 `main` 或 `master` 后，[deploy.yml](.github/workflows/deploy.yml) 会构建并发布到 GitHub Pages。

首次部署需在仓库的 `Settings → Pages` 中把 `Source` 设为 `GitHub Actions`。仓库名或站点地址变化时，同步修改 `astro.config.mjs` 中的 `site` 和 `base`。

API 参考在网站部署时生成：工作流检出私有主仓库 `main`，执行 `make api-doc`，再把 Rustdoc 输出复制到 `dist/api/`，不发布源码页面。

仓库 Secrets 需要配置 `LIOS_READ_TOKEN`，只授予 `zaihangzhizhou/LIOS` 的 `Contents: Read` 权限（fine-grained token）。缺少该 secret 时部署会失败。API 参考随站点推送、手动触发和每周定时任务更新；目前只提供 `main` 版本。

GitHub Pages 需要公开仓库，或支持私有 Pages 的计划。站点中的 GitHub 和 Release 链接指向 `zaihangzhizhou/LIOS`；主仓库或 Release 未公开时，这些链接无法访问。

## 目录

| 路径                     | 内容                            |
| ------------------------ | ------------------------------- |
| `src/pages/index.astro`  | 首页                            |
| `src/content/docs/docs/` | Starlight 文档（`/docs/`）      |
| `src/components/`        | 首页和文档组件                  |
| `src/lib/`               | URL 辅助和文档基线              |
| `src/styles/`            | 主题样式                        |
| `public/`                | logo、favicon 和社交预览图      |
| `astro.config.mjs`       | Astro、Starlight 和部署路径配置 |
| `.github/workflows/`     | GitHub Pages 工作流             |

## 内容更新

当前内容对应 LIOS v0.2.0（`lios-v0.2.0`，`afe930c`）。发布新版本后更新：

- `src/lib/docs-baseline.ts`
- `src/components/LatestRelease.astro`
- `src/components/ProjectStatus.astro`
- `src/components/SiteHeader.astro` 中的版本号
- `src/content/docs/docs/releases.mdx`
- `src/content/docs/docs/roadmap.mdx`

发布页的校验值来自 GitHub Release 的 `SHA256SUMS`。

## 许可证

Apache-2.0，见主项目的 [LICENSE](https://github.com/zaihangzhizhou/LIOS/blob/main/LICENSE)。

# AGENTS.md

AI agent 工作指引。保持准确 —— 结构或约定变化时同步更新。本文件只是**目录**，细节放 `CONTEXT.md` 和源文件内联注释。

## 这是什么

home.pwq.cat 个人网站 —— Next.js App Router（Home / About / Projects + About 兴趣子页），共享一个持久 framed shell。项目内容经 Velite 用 MDX 驱动。Blog 是独立的 Astro 站（blog.shenxianovo.com），导航外链，**不在本仓库**。

年度报告 `/recap/<年份>` 是独立全屏页面，HTML 和配套资源放在 `public/recap/`，加载方式与路由约定见 `CONTEXT.md`。

## 命令

| 命令 | 作用 |
|---|---|
| `pnpm dev` | 先构建一次内容，再起 dev server；Velite 在 Next 进程里监听 `content/`（见 `next.config.ts`） |
| `pnpm build` | `velite build` + `next build` —— 验证编译用 |
| `pnpm lint` | Biome 检查（只读） |
| `pnpm lint:fix` | Biome 检查 + 自动修复（会排序 Tailwind class 和 import） |
| `pnpm typecheck` | Velite build + `tsc --noEmit` |
| `pnpm shoot` | Playwright 截图 → `temp/shots/`（需 dev server 已开；驱动系统 Chrome，不下载 Chromium —— CDN 在部分网络下不可用） |

改完代码后必跑 `pnpm lint:fix` 再 `pnpm build`。

## 技术栈

Next.js 16 (App Router, Turbopack, static export) · React 19 · TypeScript · Tailwind v4（`@theme`，无配置文件）· shadcn/ui on **UI SDK**（`@ui-sdk/react`，beta；不是 Base UI / Radix，组件文档在 `node_modules/@ui-sdk/react/docs/llms.txt`）· next-themes · Velite · Biome（不是 ESLint/Prettier）· GitHub Pages.

## 目录 —— 动手前先看这里

- **领域概念与约定** → `CONTEXT.md`（站点结构、Playlist 规则、内容管道、styling 分层、品牌图标）
- **架构决策** → `docs/adr/`（目前为空；重要决策落这里）
- **文案 / 导航 / socials** → `src/data/site.tsx`，不写在组件里
- **颜色** → 只改 `src/styles/tokens.css`，组件里不硬编码（hero-feather 旋钮说明在 `base.css` 内联注释）
- **页面专属组件** → `app/(framed)/<page>/_components/`（就地放）；跨页共享 → `src/components/`
- **加项目** → `content/projects/<slug>.mdx`（frontmatter 见 `velite.config.ts` schema；cover / icon 源图与 MDX 同目录；正文即 `/projects/<slug>` 文章，正文为空则卡片不链接）；**加歌** → `content/songs.yaml`（字段说明见文件头注释）
- **改简历** → `content/resume.mdx`；`ResumeSection` / `ResumeEntry` 只表达内容层级，展示组件在 Resume 页面目录内
- **新页面 / SEO** → metadata 用 `lib/metadata.ts` 的 `pageMetadata()`（每页自带 canonical 和分享卡片）；非文章页加进 `site.tsx` 的 `sitePages`，sitemap 和 `/llms.txt`（`app/llms.txt/route.ts` 生成）都从它和项目数据来
- **内容查询** → 走 `lib/projects.ts` / `lib/songs.ts`，不在页面里重写 filter/sort
- Path alias `@/*` → `src/*`；Velite 输出 → `#site/content`
- `temp/` 和 `public/static/`（Velite 生成物）均 gitignored，永不提交

## Agent skills

### 领域文档

单上下文：根目录 `CONTEXT.md` + `docs/adr/`。消费规则见 `docs/agents/domain.md`。

## 部署

构建导出 `out/`，由 `.github/workflows/deploy.yml` 发布到 GitHub Pages。Cloudflare 管理主站 DNS；发布方式见 `README.md` 的部署章节。

图片由 `scripts/build-images.ts` 在构建时生成，多尺寸设置与 `next/image` 共用 `src/lib/image-settings.ts`。添加或替换图片后运行 `pnpm content`；`.generated/`、`public/optimized/`、`out/` 都是生成物。构建后运行 `pnpm check:ui` 和 `pnpm check:static`；路由验证加预览 URL：`pnpm check:static http://localhost:3000`。

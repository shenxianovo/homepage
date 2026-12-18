# 领域上下文

个人网站 home.pwq.cat 的领域词汇。术语在代码、文档、commit 里保持一致。

## 站点结构

- **Framed shell（框架外壳）** — Next.js 页面共享的持久外壳（圆角卡片 + header + footer），
  位于 `(framed)` 路由组的 layout。导航时不重挂载，因此 header 的 `layoutId`
  nav pill 能在 tab 间滑动。
- **Recap（年度报告）** — `/recap/<年份>` 直接展示 `public/recap/<年份>.html`。插画和字体
  放在 `public/recap/assets/<年份>/`，封面预加载，其余资源按阅读进度加载。2026 年的中文字体
  按封面用字分成两组，`@font-face` 的 `unicode-range` 指定封面字形。分享卡片与 canonical
  写在文件头，页面登记在 `sitePages`。GitHub Pages 解析无扩展名地址，本地开发由
  `next.config.ts` 重写到同一文件。
- **Interests（兴趣入口）** — About 页右栏的"传送门"卡片区，链向兴趣子页
  （`/about/playlist`；将来 `/about/anime`）。兴趣子页一律挂在 `/about/*` 下。

## Playlist（歌单）

- **Song（歌）** — 一条曲目记录，存于 `content/songs.yaml`（Velite data
  collection）。规模按几百首设计：加歌 = append 几行 YAML。
- **artist（演唱）** — 数组；写「点歌机上会搜的名字」。乐队歌写乐队名
  （ずっと真夜中でいいのに。），唱的是某人的翻唱版就写那个人（ACAね）。
  不做乐队/主唱的结构化区分。
- **status（状态）** — `learned`（会唱，默认，可省略）/ `learning`（在听/还在学）。
  UI 上 learned 显示话筒图标（主题绿），learning 显示耳机图标（淡色）。
- **range（音域）** — 形如 `G3-E5`。`#` 一律解析为 +1 半音（`B#5` = `C6`），
  schema 不校验音名合法性，宽进严解析。见 `lib/vocal-range.ts`。
- **我的音域** — `E2-E4`，常量 `myVocalRange`（`data/site.ts`）。
- **Transpose plan（降调方案）** — 把歌塞进我音域的最优方案。优先级：
  1. 原调；2. 降八度（不改调性，听感最接近原曲，优于一切机器降 key）；
  3. 按 key 数从小到大：降k → 降八度再升k → 降八度再降k。
  机器升降上限 ±6 key（KTV 点歌机的实际限制）。
- **歌单展示** — 降八度是默认唱法，不打标；只标偏离默认的：`−k` / `+k`（点歌机
  调 key）、原调、超出、未标。筛选按这四类（直接唱 / 要调 key / 超出 / 未标）分。
  歌按第一位 artist 分组，组头吸顶，桌面端左侧有歌手目录。音域条用固定刻度
  C2–C6，画我的音域、原曲和调整后的位置。
- **平台图标** — 歌名链到第一个链接；其余链接按域名映射平台图标
  （`lib/platform-icons.ts`），未知域名用通用外链图标。

## Resume（在线简历）

**Resume Section（简历分类）**：
在线简历的第一层内容单元。目前依次为基本情况、实习经历、个人项目、教育经历和其他。
每个分类在 MDX 里写 `id` 和 `title`，构建时据此生成目录（`velite.config.ts` 的
`resumeSections`），`id` 也是页面锚点。页面默认全部展开，「摘要」只隐藏条目正文，
保留标题、摘要句和标签。
_Avoid_: Experience、时间线

**Resume Entry（简历条目）**：
分类下的一段具体经历，例如一段实习、一所学校或一个项目。基本情况和其他可以直接承载内容，不强制包含条目。
机构经历可带 `logo`（图放 `public/images/resume/`），个人项目和社团不带。
_Avoid_: 卡片、时间线节点

**Redacted（涂黑姓名）**：
公开简历不写真名，MDX 里用 `<Redacted />` 占位。PDF 简历由访客发邮件获取，入口文案在 `data/site.tsx` 的 `resumePage`。

## 内容管道

- **Velite collection** — MDX/YAML → 类型安全数据。`projects`（MDX，一文件
  一项目）、`songs`（单 YAML 文件）。查询一律走 `lib/projects.ts` /
  `lib/songs.ts`，不在页面里重写 filter/sort。
- **Project Article（项目文章）** — 项目 MDX 的正文，发布在 `/projects/<slug>`，写命名、
  发心、截图等。正文为空的项目不生成页面，卡片也不链接（`hasArticle`）。文章排版用
  `styles/prose.css` 的 `.prose`；正文里的相对路径图片由 Velite 复制、构建时生成多尺寸。
- **cover 图** — 源图放 `content/projects/` 与 MDX 同目录，相对路径引用；
  `public/static/` 是生成物（gitignored，每次构建清空），永不手动提交。

## SEO / GEO

- **分享卡片** — Next 对子页面的 `openGraph` / `twitter` 是整体替换而不是合并，所以每页都经
  `pageMetadata()` 设自己的 canonical、og 和 twitter；项目文章用 cover（没有就用 icon）作分享图。
  项目可用 `metaTitle` 补充搜索和分享标题，卡片、文章主标题和结构化数据仍用 `title`。
- **路由清单** — sitemap 由首页、`sitePages` 和项目文章组成，`pnpm check:static` 要求它和
  `out/` 里导出的页面一一对应。`/llms.txt` 从同一份数据生成，不手写。
- **结构化数据** — 全站一份 Person / WebSite / Blog（`SiteJsonLd`）；About、Resume 标
  `ProfilePage`，项目文章标 `SoftwareSourceCode`，都用 `@id` 指回同一个 Person。
  Person 的简介 `site.bio` 跟 GitHub profile README 保持一致。

## Styling

- **字体** — 英文正文 Inter、英文标题 Sora，中文统一 Noto Sans SC。
  `fonts.css` 引入 Fontsource 字体包，字体栈集中在 `theme.css`。字体随站点自托管，
  中文按 Unicode 范围按需加载，不预加载整套字库，也不依赖构建时的 Google 下载。
  系统字体仅作为加载期间或缺失字形时的回退。
- **Token 三层** — `tokens.css`（oklch 原始变量，颜色唯一来源）→
  `theme.css`（映射成 Tailwind utilities）→ `base.css`（重置 + 特效，
  含 hero-feather 遮罩，旋钮说明见文件内注释）。改色只改 tokens.css。
  `prose.css` 是长文排版，只用 token 映射出的 utilities。
- **视觉分层** — 外层是玻璃框架（Apple / Fluent 的半透明卡片 + 背景渐变），框架内的
  部件按 Material 3 Expressive 做：
  | 做法 | 落在哪 |
  |---|---|
  | 用色调容器分层，不用描边和阴影 | `surface-container(-high)`、`primary/tertiary-container`；容器略透明，透出玻璃框架 |
  | 悬停、按下时形状变形 | 卡片圆角 24→32、图标块变圆并转一点、按钮按下变方；过渡用 `ease-spring`。变形用具体半径（高度一半），不用 `rounded-full`，`check:ui` 会查 |
  | 状态层 + 波纹 | 可点的面加 `.press`（`base.css`），`components/ripple.tsx` 一个全局监听负责波纹 |
  | 表现性形状 | 头像裁成 9 瓣饼干形（`shape-defs.tsx` 的 `cookie9`，与 pwq.cat 同款） |
  | 明暗切换 | 两态按钮，切到和系统一致时回到「跟随系统」；新配色从按钮处圆形扩散 |
  | 首页视差 | 吉祥物插画拆成 5 个景深层（`public/images/hero/`：天空、树冠、吉祥物、草坡、光点），被挡住的部分已补全；吉祥物层内再拆眼白、左/右瞳孔、挖空眼眶的猫体和嘴巴，瞳孔以猫眼屏幕坐标为原点跟随指针转动，嘴巴随视线微移并在指针靠近或按下时轻张，图层到齐后整体淡入。原图 `hero-mascot.png` 保留作分享卡片 |

  保留的站点特征：Sora 标题 + 绿点、吉祥物背景、玻璃框架、绿色主色。
- **交互组件** — 弹出、切换等交互行为走 UI SDK（`@ui-sdk/react`），外观在
  `src/components/ui/`：toggle 定义两种样式，`connected`（连体按钮组，选中项变成整颗胶囊）和
  `chip`（独立切换）；popover 的进出场用 `data-starting-style` / `data-ending-style`
  过渡，不引 tw-animate-css。`globals.css` 第一行引入 `@ui-sdk/core/layer.css`，
  让站点样式总能覆盖 UI SDK 的基础样式。
- **品牌图标** — GitHub/LinkedIn/Bilibili 等品牌 SVG 手绘在
  `brand-icons.tsx`（icon 库因商标原因移除了品牌图标，别试图从库里引）。

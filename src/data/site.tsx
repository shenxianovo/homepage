import type { LucideIcon } from "lucide-react"
import { BookOpen, Code2, ListMusic, Mail, MapPin } from "lucide-react"
import type { ComponentType, ReactNode, SVGProps } from "react"
import { BilibiliIcon, GithubIcon, LinkedinIcon, XIcon } from "@/components/brand-icons"

type IconType = LucideIcon | ComponentType<SVGProps<SVGSVGElement>>

export const site = {
  name: "shenxianovo",
  url: "https://home.pwq.cat",
  blogUrl: "https://blog.shenxianovo.com",
  avatar: "/images/profile.jpg",
  greeting: "你好，我是",
  description: "欢迎光临小站～随便看看，这里什么都有一点 Orz",
  // Who I am, for structured data and llms.txt; kept in step with the GitHub profile README.
  bio: "武汉大学人工智能专业本科生，2027 年 6 月毕业，毕业后直接工作。实习过字节跳动、哔哩哔哩和网易云音乐。",
  meUrl: "https://github.com/shenxianovo/me",
  projectsLabel: "我的项目",
  contactLabel: "认识一下",
  homeLabel: "首页",
  menuLabel: "菜单",
  themeLabel: "切换主题",
  hero: {
    image: "/images/hero-mascot.png",
    width: 1536,
    height: 1024,
    alt: "背景图",
  },
  info: [
    { label: "近况", icon: null, value: <>找工作ing</> },
    { label: "坐标", icon: MapPin, value: <>武汉</> },
  ] satisfies { label: string; icon: LucideIcon | null; value: ReactNode }[],
} as const

export const navLinks: { label: string; href: string }[] = [
  { label: site.homeLabel, href: "/" },
  { label: "关于", href: "/about" },
  { label: "项目", href: "/projects" },
  { label: "博客", href: site.blogUrl },
]

export const home = {
  links: [
    {
      id: "projects",
      title: "我的项目",
      description: "玩具...玩具...和神秘的玩具...",
      href: "/projects",
      icon: Code2,
    },
    {
      id: "blog",
      title: "写作与笔记",
      description: "似乎没什么东西呢...",
      href: site.blogUrl,
      icon: BookOpen,
    },
    {
      id: "playlist",
      title: "我的歌单",
      description: "会的歌太多太散了于是...",
      href: "/about/playlist",
      icon: ListMusic,
    },
  ],
} as const

type Social = { label: string; href: string; icon: IconType }

const github: Social = { label: "GitHub", href: "https://github.com/shenxianovo", icon: GithubIcon }
const emailAddress = "shenxianovo@gmail.com"
const email: Social = { label: "邮箱", href: `mailto:${emailAddress}`, icon: Mail }

export const socials: Social[] = [
  github,
  { label: "X", href: "https://x.com/shenxianovo", icon: XIcon },
  { label: "Bilibili", href: "https://space.bilibili.com/446305918", icon: BilibiliIcon },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/shenxianovo", icon: LinkedinIcon },
  email,
]

// My singable range — drives the transpose plans on /about/playlist.
export const myVocalRange = "E2-E4"

export const playlist = {
  title: "Playlist",
  metaDescription: "KTV 选择困难症解决方案",
  description: (
    <>
      KTV 选择困难症解决方案 不定时更新（<s>其实是懒得录入 嘻嘻</s>。。
    </>
  ),
  rangeLabel: "我的音域",
  rangeNote: "默认低八度唱，只标要调 key 的歌",
  legend: { mine: "我能唱", original: "原曲", shifted: "调整后" },
  searchLabel: "搜歌名或歌手",
  searchPlaceholder: "搜歌名 / 歌手…",
  filtersLabel: "按怎么唱筛选",
  filters: { all: "全部", direct: "直接唱", key: "要调 key", out: "超出", none: "未标" },
  learnedOnly: "只看会唱",
  random: "随机来一首",
  backToTop: "返回顶部",
  count: (visible: number, total: number) => `${visible} / ${total} 首`,
  groupCount: (n: number) => `${n} 首`,
  artistsLabel: "按歌手跳转",
  learned: "会唱",
  learning: "在听，还在学",
  openIn: (platform: string) => `在 ${platform} 打开`,
  empty: "没有匹配的歌，换个关键词试试。",
  planTipLabel: "怎么唱",
  plan: {
    original: { text: "原调", tip: "按原八度唱" },
    out: { text: "超出", tip: "点歌机最多 ±6 key，怎么调都放不进我的音域" },
    none: { text: "未标", tip: "还没记这首的音域" },
    keyTip: (key: number, octaveDown: boolean) =>
      `点歌机${key > 0 ? "升" : "降"} ${Math.abs(key)} key，${octaveDown ? "自己低八度唱" : "按原八度唱"}`,
  },
}

// Pages besides home and project articles; the sitemap and llms.txt list them in this order.
export const sitePages = [
  { title: "About", href: "/about", description: "近况、兴趣入口与联系方式。" },
  {
    title: "Resume",
    href: "/about/resume",
    description: "在线简历：教育、实习、个人项目与其他经历。",
  },
  {
    title: "Playlist",
    href: "/about/playlist",
    description: "KTV 歌单，以及按我的音域算出的降调方案。",
  },
  { title: "Projects", href: "/projects", description: "个人项目列表，每个项目有一篇介绍文章。" },
  {
    title: "继续，下一首！ · 2026 年度人生报告",
    href: "/recap/2026",
    description: "把这一年做成一张专辑，25 首曲目，收录写代码、唱歌和在 VRChat 里看过的风景。",
  },
]

export const projectsPage = {
  all: "全部",
  filtersLabel: "按类型筛选",
  back: "全部项目",
  source: "源码",
  live: "访问",
}

export const resumePage = {
  // The public page hides the real name; the PDF goes out by email.
  request: {
    ...email,
    href: `${email.href}?subject=${encodeURIComponent("PDF 简历")}`,
    text: "获取 PDF 简历",
  },
  copyEmail: { address: emailAddress, label: "复制邮箱", done: "已复制" },
  github: { ...github, text: "github.com/shenxianovo" },
  redacted: { label: "已隐藏姓名" },
  tocLabel: "简历目录",
  modesLabel: "显示详略",
  modes: { brief: "摘要", full: "完整" },
}

// Future: a "Currently into" list for anime lives at /about/anime one day —
// songs already have their own page (/about/playlist, data in content/songs.yaml).

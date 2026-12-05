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
  taglineCn: "把想法做成",
  taglineCnRest: "能用的东西。",
  description: "欢迎光临小站～随便看看，这里什么都有一点 Orz",
  projectsLabel: "我的项目",
  contactLabel: "认识一下",
  homeLabel: "首页",
  menuLabel: "菜单",
  themeLabel: "切换主题",
  hero: {
    image: "/images/hero-mascot.png",
    alt: "背景图",
  },
  info: [
    { label: "近况", icon: null, value: <>实习ing，找工作ing</> },
    {
      label: "学校",
      icon: BookOpen,
      value: (
        <>
          武汉大学 <s>罕见！</s> ｜ 人工智能
        </>
      ),
    },
    { label: "坐标", icon: MapPin, value: <>上海</> },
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
const email: Social = { label: "邮箱", href: "mailto:shenxianovo@outlook.com", icon: Mail }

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

export const projectsPage = {
  all: "全部",
  filtersLabel: "按类型筛选",
}

export const resumePage = {
  // The first contact is the primary action; text is shown as written.
  contacts: [
    { ...email, text: "shenxianovo@outlook.com" },
    { ...github, text: "github.com/shenxianovo" },
  ],
  print: "导出 PDF",
  tocLabel: "简历目录",
  modesLabel: "显示详略",
  modes: { brief: "摘要", full: "完整" },
  modeHint: "摘要：每段经历只留一句话和标签",
}

// Future: a "Currently into" list for anime lives at /about/anime one day —
// songs already have their own page (/about/playlist, data in content/songs.yaml).

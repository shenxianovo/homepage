import { ArrowRight, FileText, ListMusic } from "lucide-react"
import type { CSSProperties } from "react"
import { JsonLd, profilePageJsonLd } from "@/components/json-ld"
import { PageHeading } from "@/components/layout/page-heading"
import { SocialLinks } from "@/components/layout/social-links"
import { SmartLink } from "@/components/smart-link"
import { site } from "@/data/site"
import { pageMetadata } from "@/lib/metadata"
import { cn } from "@/lib/utils"

export const metadata = pageMetadata({
  title: "About",
  path: "/about",
  description: "一点关于 shenxianovo：学生、开发者、二次元爱好者。",
})

// Portal cards into the "another side of me" pages. Anime joins later.
const interests = [
  {
    title: "Playlist",
    description: "我的歌单",
    href: "/about/playlist",
    icon: ListMusic,
    tone: "bg-tertiary-container text-on-tertiary-container",
  },
  {
    title: "Resume",
    description: "在线简历",
    href: "/about/resume",
    icon: FileText,
    tone: "bg-primary-container text-on-primary-container",
  },
]

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-12">
      <JsonLd data={profilePageJsonLd("/about")} />
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <section className="flex flex-col gap-6">
          <PageHeading title="About" />
          <div className="max-w-xl space-y-4 text-muted-foreground leading-relaxed">
            <p>
              どもども〜，我是 {site.name}{" "}
              <s>这网名不知道啥时候起的...有点神秘 想换一个但是本人起名废Orz</s>
            </p>
            <p>
              武汉大学 人工智能专业（入学是水利水电，后来转到计算机学院，想学软件工程结果被调剂到了
              AI，不过现在还是想做软件工程（
            </p>
            <p>
              大四学生，找工作ing。 <b>本页有简历！如果感兴趣可以看看～</b>{" "}
              大学还没读完，倒是完整见证了大模型从智障进化到能独立干活。。。
              <s>原来我早就是天才程序员了！</s>
            </p>
            <p>
              古法学过 C# 和 Python。剩下全是用 AI 蹬的：Go、TypeScript、React、Next.js、Vue.js……
            </p>
            <p>
              不写代码的时候，大概在看番，打游戏（最近沉迷VRChat... 欢迎找我玩），或者唱 J-POP
              Vocaloid 和动漫歌。
            </p>
          </div>
        </section>

        <section className="flex flex-col gap-3 lg:pt-14">
          <h2 className="mx-1 mb-1 flex items-center gap-3 font-medium text-primary text-sm tracking-wider after:h-px after:flex-1 after:bg-border">
            还有这些
          </h2>
          {interests.map((item, i) => (
            <SmartLink
              key={item.href}
              href={item.href}
              style={{ "--i": i } as CSSProperties}
              className="rise press group flex items-center gap-4 rounded-panel bg-surface-container p-5 transition-[border-radius] duration-500 ease-spring hover:rounded-[2rem] focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-4"
            >
              <span
                className={cn(
                  "flex size-12 shrink-0 items-center justify-center rounded-2xl transition-[border-radius,rotate] duration-500 ease-spring group-hover:rotate-[-8deg] group-hover:rounded-3xl",
                  item.tone,
                )}
              >
                <item.icon className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display font-semibold text-lg">{item.title}</span>
                <span className="mt-0.5 block text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </span>
              </span>
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-[background-color,color] duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                <ArrowRight className="size-4" />
              </span>
            </SmartLink>
          ))}
        </section>
      </div>

      <section id="contact" className="flex scroll-mt-24 flex-col gap-6">
        <div>
          <PageHeading title="Contact" as="h2" size="section" />
          <p className="mt-3 max-w-xl text-muted-foreground leading-relaxed">
            聊技术、合作，或者单纯想安利一部番、一首歌，都欢迎来找我～
          </p>
        </div>

        <SocialLinks variant="pill" />
      </section>
    </div>
  )
}

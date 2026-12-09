import { site, sitePages, socials } from "@/data/site"
import { getProjects } from "@/lib/projects"

export const dynamic = "force-static"

/** https://llmstxt.org — a Markdown index of the site for LLMs, built from the same data as the pages. */
export function GET() {
  const projects = getProjects().map((project) => {
    const links = [
      project.github ? `源码 ${project.github}` : null,
      project.live ? `网站 ${project.live}` : null,
    ].filter(Boolean)
    const href = project.hasArticle
      ? `${site.url}/projects/${project.slug}`
      : (project.github ?? project.live)
    const title = href ? `[${project.title}](${href})` : project.title
    return `- ${title}: ${project.description}${links.length > 0 ? `（${links.join("，")}）` : ""}`
  })

  const external = [
    { label: "Blog", href: site.blogUrl, note: "独立博客" },
    {
      label: "ME.md",
      href: site.meUrl,
      note: "写给自己和 AI Agent 的个人档案，想了解我从这里开始",
    },
    ...socials.filter((s) => /^https?:\/\//.test(s.href)).map((s) => ({ ...s, note: "" })),
  ].map(({ label, href, note }) => `- [${label}](${href})${note ? `: ${note}` : ""}`)

  const body = [
    `# ${site.name}`,
    "",
    `> ${site.bio}`,
    "",
    `个人网站 ${site.url}，有简历、项目介绍和歌单。`,
    "",
    "## 页面",
    "",
    `- [首页](${site.url}): ${site.description}`,
    ...sitePages.map((page) => `- [${page.title}](${site.url}${page.href}): ${page.description}`),
    "",
    "## 项目",
    "",
    ...projects,
    "",
    "## 外部链接",
    "",
    ...external,
    "",
  ].join("\n")

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}

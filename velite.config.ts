import rehypeAutolinkHeadings from "rehype-autolink-headings"
import rehypePrettyCode from "rehype-pretty-code"
import rehypeSlug from "rehype-slug"
import remarkGfm from "remark-gfm"
import { defineCollection, defineConfig, s } from "velite"

const projects = defineCollection({
  name: "Project",
  pattern: "projects/**/*.mdx",
  schema: s
    .object({
      title: s.string().max(120),
      // Keep the project name short on cards and in the article heading.
      metaTitle: s.string().max(120).optional(),
      path: s.path(),
      description: s.string().max(280),
      types: s.array(s.string()).default([]),
      // Languages, frameworks and technologies only; not platforms, products or features.
      tags: s.array(s.string()).default([]),
      cover: s.image().optional(),
      // App icon, shown on the card when there is no cover and above the article title.
      icon: s.image().optional(),
      live: s.string().url().optional(),
      github: s.string().url().optional(),
      featured: s.boolean().default(false),
      order: s.number().default(0),
      draft: s.boolean().default(false),
      raw: s.raw(),
      // The MDX body is the project's article at /projects/<slug>.
      content: s.mdx(),
    })
    .transform(({ raw, ...data }) => {
      const slug = data.path.replace(/^projects\//, "")
      return { ...data, slug, hasArticle: raw.trim().length > 0 }
    }),
})

const songs = defineCollection({
  name: "Song",
  pattern: "songs.yaml",
  schema: s.object({
    title: s.string(),
    artist: s.array(s.string()).min(1),
    lyricist: s.string().optional(),
    composer: s.string().optional(),
    // Vocal range like "G3-E5" (# = +1 semitone, so B#5 parses as C6).
    range: s
      .string()
      .regex(/^[A-G]#?\d-[A-G]#?\d$/, "range must look like G3-E5")
      .optional(),
    links: s.array(s.string().url()).default([]),
    note: s.string().optional(),
    status: s.enum(["learned", "learning"]).default("learned"),
  }),
})

/** Table of contents for the resume, read from its `<ResumeSection id title>` tags. */
function resumeSections(source: string) {
  return source
    .split(/(?=<ResumeSection\b)/)
    .filter((chunk) => chunk.startsWith("<ResumeSection"))
    .map((chunk) => {
      const tag = chunk.slice(0, chunk.indexOf(">"))
      const id = tag.match(/\bid="([^"]+)"/)?.[1]
      const title = tag.match(/\btitle="([^"]+)"/)?.[1]
      if (!id || !title) throw new Error(`ResumeSection needs id and title: ${tag}`)
      return { id, title, entries: (chunk.match(/<ResumeEntry\b/g) ?? []).length }
    })
}

const resumes = defineCollection({
  name: "Resume",
  pattern: "resume.mdx",
  schema: s
    .object({
      title: s.string().max(120),
      description: s.string().max(280),
      // For search results and share cards; the page shows `description`.
      metaDescription: s.string().max(160),
      // Quick facts shown above the sections.
      facts: s.array(s.object({ label: s.string(), value: s.string() })).default([]),
      raw: s.raw(),
      content: s.mdx(),
    })
    .transform(({ raw, ...data }) => ({ ...data, sections: resumeSections(raw) })),
})

export default defineConfig({
  root: "content",
  output: {
    data: ".velite",
    assets: "public/static",
    base: "/static/",
    name: "[name]-[hash:6].[ext]",
    clean: true,
  },
  collections: { projects, resumes, songs },
  mdx: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      rehypeSlug,
      [rehypePrettyCode, { theme: { dark: "github-dark", light: "github-light" } }],
      [rehypeAutolinkHeadings, { behavior: "wrap" }],
    ],
  },
})

import { ArrowLeft, ArrowUpRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { GithubIcon } from "@/components/brand-icons"
import { JsonLd, projectJsonLd } from "@/components/json-ld"
import { PageHeading } from "@/components/layout/page-heading"
import { projectsPage } from "@/data/site"
import { pageMetadata } from "@/lib/metadata"
import { getProjectArticle, getProjectArticles } from "@/lib/projects"
import { ProjectArticle } from "./_components/project-article"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return getProjectArticles().map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: Props) {
  const project = getProjectArticle((await params).slug)
  if (!project) return {}
  const image = project.cover ?? project.icon
  return pageMetadata({
    title: project.metaTitle ?? project.title,
    description: project.description,
    path: `/projects/${project.slug}`,
    image: image ? { ...image, alt: project.title } : undefined,
    type: "article",
  })
}

const linkClass =
  "press flex h-10 items-center gap-2 rounded-[12px] bg-surface-container-high px-4 font-medium text-sm transition-[border-radius] duration-500 ease-spring hover:rounded-[20px] focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"

export default async function ProjectPage({ params }: Props) {
  const project = getProjectArticle((await params).slug)
  if (!project) notFound()
  const { title, description, types, tags, cover, icon, live, github, content } = project

  return (
    <article className="mx-auto w-full max-w-3xl">
      <JsonLd data={projectJsonLd(project)} />
      <Link
        href="/projects"
        className="press -ml-3 inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-muted-foreground text-sm transition-colors hover:text-foreground"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        {projectsPage.back}
      </Link>

      <header className="mt-8">
        {icon ? (
          <Image src={icon.src} alt="" width={64} height={64} className="mb-5 size-16" />
        ) : null}
        <PageHeading title={title} />
        <p className="mt-5 text-lg text-muted-foreground leading-relaxed">{description}</p>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          {github ? (
            <a href={github} target="_blank" rel="noopener noreferrer" className={linkClass}>
              <GithubIcon aria-hidden="true" className="size-4" />
              {projectsPage.source}
            </a>
          ) : null}
          {live ? (
            <a href={live} target="_blank" rel="noopener noreferrer" className={linkClass}>
              <ArrowUpRight aria-hidden="true" className="size-4" />
              {projectsPage.live}
            </a>
          ) : null}
          <ul className="flex flex-wrap gap-2 sm:ml-auto">
            {[...types, ...tags].map((tag) => (
              <li
                key={tag}
                className="rounded-[8px] bg-surface-container px-2.5 py-1 font-medium text-muted-foreground text-xs"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </header>

      {cover ? (
        <Image
          src={cover.src}
          alt={title}
          width={cover.width}
          height={cover.height}
          sizes="(max-width: 768px) 100vw, 768px"
          className="mt-10 h-auto w-full rounded-panel"
          priority
        />
      ) : null}

      <div className="mt-10">
        <ProjectArticle code={content} />
      </div>
    </article>
  )
}

import type { ComponentType, ReactNode } from "react"
import { Fragment, jsx, jsxs } from "react/jsx-runtime"

type ResumeSectionProps = {
  id: string
  title: string
  description?: string
  children: ReactNode
}

type ResumeEntryProps = {
  title: string
  role?: string
  period?: string
  summary: string
  tags?: string[]
  children: ReactNode
}

// Direct-child selectors only: entries nest their own body and tag list.
const bodyClasses =
  "space-y-3 text-muted-foreground leading-relaxed [&>ul>li]:pl-1 [&>ul>li]:marker:text-primary [&>ul]:list-disc [&>ul]:space-y-1.5 [&>ul]:pl-5 [&_strong]:font-semibold [&_strong]:text-foreground [&_a]:font-medium [&_a]:text-primary-dark [&_a]:underline-offset-4 [&_a:hover]:underline dark:[&_a]:text-primary"

function ResumeSection({ id, title, description, children }: ResumeSectionProps) {
  return (
    <section id={id} className="scroll-mt-20 lg:scroll-mt-8 [&+&]:mt-12">
      <h2 className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-bold font-display text-2xl tracking-tight">
        {title}
        {description ? (
          <span className="font-normal font-sans text-muted-foreground text-sm tracking-normal">
            {description}
          </span>
        ) : null}
      </h2>
      <div className={`mt-3 ${bodyClasses}`}>{children}</div>
    </section>
  )
}

function ResumeEntry({ title, role, period, summary, tags = [], children }: ResumeEntryProps) {
  return (
    <article className="grid gap-1 border-border border-t py-5 first-of-type:border-t-0 first-of-type:pt-2 md:grid-cols-[8rem_minmax(0,1fr)] md:gap-6 print:break-inside-avoid">
      {period ? (
        <p className="pt-1 font-mono text-muted-foreground/80 text-xs leading-relaxed">{period}</p>
      ) : (
        <span />
      )}
      <div className="min-w-0">
        <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="font-bold text-foreground text-lg">{title}</span>
          {role ? <span className="text-sm">{role}</span> : null}
        </p>
        {summary ? <p className="mt-1.5 text-foreground">{summary}</p> : null}
        <div className={`mt-3 group-data-[mode=brief]/resume:hidden ${bodyClasses}`}>
          {children}
        </div>
        {tags.length > 0 ? (
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-primary-soft px-2.5 py-0.5 font-medium text-primary-dark text-xs dark:text-primary"
              >
                {tag}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  )
}

type MdxModule = {
  default: ComponentType<{ components?: Record<string, ComponentType<never>> }>
}

function compileMdx(code: string) {
  // The code is generated at build time from the repository-owned resume.mdx.
  return new Function(code)({ Fragment, jsx, jsxs }) as MdxModule
}

export function ResumeContent({ code }: { code: string }) {
  const Content = compileMdx(code).default

  return (
    <Content
      components={{
        ResumeEntry: ResumeEntry as ComponentType<never>,
        ResumeSection: ResumeSection as ComponentType<never>,
      }}
    />
  )
}

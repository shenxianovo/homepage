import Image from "next/image"
import type { ComponentType, ReactNode } from "react"
import { resumePage } from "@/data/site"
import { compileMdx } from "@/lib/mdx"

type ResumeSectionProps = {
  id: string
  title: string
  description?: string
  children: ReactNode
}

type ResumeEntryProps = {
  title: string
  /** Path under `public/`, e.g. `/images/resume/whu.png`. */
  logo?: string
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

function ResumeEntry({
  title,
  logo,
  role,
  period,
  summary,
  tags = [],
  children,
}: ResumeEntryProps) {
  return (
    <article className="border-border border-t py-5 first-of-type:border-t-0 first-of-type:pt-2">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
        <div className="flex min-w-0 items-center gap-3">
          {logo ? (
            // Transparent, dark-inked logos need a light tile to stay legible in dark mode.
            <span className="flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-white/95 p-1 ring-1 ring-border/70">
              <Image
                src={logo}
                alt=""
                aria-hidden="true"
                width={32}
                height={32}
                sizes="32px"
                className="size-full object-contain"
              />
            </span>
          ) : null}
          <p className="flex min-w-0 flex-wrap items-baseline gap-x-3">
            <span className="font-bold text-foreground text-lg">{title}</span>
            {role ? (
              // The divider only makes sense while both sit on one line.
              <span className="text-muted-foreground text-sm sm:border-foreground/20 sm:border-l sm:pl-3 sm:leading-4">
                {role}
              </span>
            ) : null}
          </p>
        </div>
        {period ? (
          <p className="shrink-0 font-mono text-muted-foreground/80 text-xs tabular-nums">
            {period}
          </p>
        ) : null}
      </div>
      {summary ? (
        <p className="mt-3 border-primary/40 border-l-2 pl-3 text-foreground/90">{summary}</p>
      ) : null}
      <div className={`mt-3 group-data-[mode=brief]/resume:hidden ${bodyClasses}`}>{children}</div>
      {tags.length > 0 ? (
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-[8px] bg-primary-container px-2.5 py-0.5 font-medium text-on-primary-container text-xs"
            >
              {tag}
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  )
}

/** A blacked-out name; the real one never enters the source or the page. */
function Redacted() {
  return (
    <span
      role="img"
      aria-label={resumePage.redacted.label}
      className="inline-block h-[1.05em] w-[3.4em] select-none rounded-[4px] bg-foreground align-[-0.14em]"
    />
  )
}

export function ResumeContent({ code }: { code: string }) {
  const Content = compileMdx(code)

  return (
    <Content
      components={{
        Redacted,
        ResumeEntry: ResumeEntry as ComponentType<never>,
        ResumeSection: ResumeSection as ComponentType<never>,
      }}
    />
  )
}

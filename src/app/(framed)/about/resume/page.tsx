import { JsonLd, profilePageJsonLd } from "@/components/json-ld"
import { PageHeading } from "@/components/layout/page-heading"
import { SmartLink } from "@/components/smart-link"
import { resumePage } from "@/data/site"
import { pageMetadata } from "@/lib/metadata"
import { getResume } from "@/lib/resume"
import { cn } from "@/lib/utils"
import { ResumeContent } from "./_components/resume-content"
import { ModeToggle, ResumeModes, ResumeToc } from "./_components/resume-controls"

const resume = getResume()

export const metadata = pageMetadata({
  title: resume.title,
  path: "/about/resume",
  description: resume.metaDescription,
})

const actionClass =
  "press flex h-11 items-center gap-2.5 rounded-2xl bg-surface-container-high px-4 font-medium text-sm transition-[border-radius] duration-500 ease-spring hover:rounded-[22px] focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"

export default function ResumePage() {
  const [primary, ...contacts] = resumePage.contacts

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 lg:gap-12">
      <JsonLd data={profilePageJsonLd("/about/resume")} />
      <header>
        <PageHeading title={resume.title} />
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground leading-relaxed">
          {resume.description}
        </p>
      </header>

      <ResumeModes className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
        {/* Below lg the aside dissolves, so its section bar can stick across the whole page. */}
        <aside className="max-lg:contents lg:sticky lg:top-8 lg:self-start">
          <div className="flex flex-col gap-2">
            <SmartLink
              href={primary.href}
              className={cn(actionClass, "bg-primary text-primary-foreground")}
            >
              <primary.icon aria-hidden="true" className="size-4" />
              {primary.text}
            </SmartLink>
            {contacts.map((contact) => (
              <SmartLink key={contact.href} href={contact.href} className={actionClass}>
                <contact.icon aria-hidden="true" className="size-4 text-muted-foreground" />
                {contact.text}
              </SmartLink>
            ))}
          </div>
          {/* Phones: one sticky bar with sections and the mode toggle. Desktop: both in the sticky aside. */}
          <div className="sticky top-0 z-10 -mx-6 mt-4 flex items-center gap-2 border-border border-b bg-card/95 px-6 py-2 backdrop-blur-md sm:-mx-10 sm:px-10 lg:static lg:mx-0 lg:mt-8 lg:flex-col lg:items-start lg:gap-6 lg:border-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
            <ResumeToc
              sections={resume.sections}
              className="min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] lg:w-full lg:overflow-visible"
            />
            <ModeToggle className="shrink-0 lg:self-start" />
          </div>
        </aside>

        <div className="min-w-0 max-lg:mt-6">
          {resume.facts.length > 0 ? (
            // Tiles 4px apart; clipping the group rounds only its outer corners.
            <dl className="mb-10 grid grid-cols-2 gap-1 overflow-hidden rounded-panel md:grid-cols-4">
              {resume.facts.map((fact) => (
                <div key={fact.label} className="rounded-[6px] bg-surface-container px-4 py-3">
                  <dt className="text-muted-foreground text-xs">{fact.label}</dt>
                  <dd className="mt-0.5 font-semibold text-sm">{fact.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          <ResumeContent code={resume.content} />
        </div>
      </ResumeModes>
    </div>
  )
}

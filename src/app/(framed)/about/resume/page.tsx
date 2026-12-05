import { PageHeading } from "@/components/layout/page-heading"
import { SmartLink } from "@/components/smart-link"
import { resumePage } from "@/data/site"
import { getResume } from "@/lib/resume"
import { cn } from "@/lib/utils"
import { ResumeContent } from "./_components/resume-content"
import { ModeToggle, PrintButton, ResumeModes, ResumeToc } from "./_components/resume-controls"

const resume = getResume()

export const metadata = {
  title: resume.title,
  alternates: { canonical: "/about/resume" },
  description: resume.description,
}

const actionClass =
  "flex h-10 items-center gap-2.5 rounded-lg border border-border bg-card px-3.5 font-medium text-sm transition-colors hover:border-primary hover:text-primary-dark dark:hover:text-primary"

export default function ResumePage() {
  const [primary, ...contacts] = resumePage.contacts

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 lg:gap-12">
      <header>
        <PageHeading title={resume.title} />
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground leading-relaxed print:hidden">
          {resume.description}
        </p>
      </header>

      <ResumeModes className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
        {/* Below lg the aside dissolves, so its section bar can stick across the whole page. */}
        <aside className="max-lg:contents lg:sticky lg:top-8 lg:self-start print:hidden">
          <div className="grid grid-cols-2 gap-2 lg:flex lg:flex-col">
            <SmartLink
              href={primary.href}
              className={cn(
                actionClass,
                "col-span-2 border-transparent bg-primary text-primary-foreground hover:border-transparent hover:bg-primary-dark hover:text-primary-foreground dark:hover:text-primary-foreground",
              )}
            >
              <primary.icon aria-hidden="true" className="size-4" />
              {primary.text}
            </SmartLink>
            {contacts.map((contact) => (
              <SmartLink key={contact.href} href={contact.href} className={actionClass}>
                <contact.icon aria-hidden="true" className="size-4 text-muted-foreground" />
                <span className="lg:hidden">{contact.label}</span>
                <span className="hidden lg:inline">{contact.text}</span>
              </SmartLink>
            ))}
            <PrintButton className={cn(actionClass, "cursor-pointer")} />
          </div>
          {/* Phones: one sticky bar with sections and the mode toggle. Desktop: both in the sticky aside. */}
          <div className="sticky top-0 z-10 -mx-6 mt-4 flex items-center gap-2 border-border border-b bg-card/95 px-6 py-2 backdrop-blur-md sm:-mx-10 sm:px-10 lg:static lg:mx-0 lg:mt-8 lg:flex-col lg:items-start lg:gap-6 lg:border-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
            <ResumeToc
              sections={resume.sections}
              className="min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] lg:w-full lg:overflow-visible"
            />
            <div className="shrink-0 lg:flex lg:flex-col lg:gap-2">
              <ModeToggle className="lg:self-start" />
              <p className="hidden text-muted-foreground text-xs leading-relaxed lg:block">
                {resumePage.modeHint}
              </p>
            </div>
          </div>
        </aside>

        <div className="min-w-0 max-lg:mt-6">
          {resume.facts.length > 0 ? (
            <dl className="mb-10 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-4">
              {resume.facts.map((fact) => (
                <div key={fact.label} className="bg-card px-4 py-3">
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

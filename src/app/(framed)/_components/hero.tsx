import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { PageHeading } from "@/components/layout/page-heading"
import { buttonVariants } from "@/components/ui/button"
import { site } from "@/data/site"
import { cn } from "@/lib/utils"

export function Hero() {
  return (
    <section className="relative isolate pt-6 pb-8 sm:pt-10 md:min-h-[35rem] md:pt-16 md:pb-12">
      <div className="relative z-10 mx-6 sm:mx-10 md:w-[46%]">
        <PageHeading eyebrow={site.greeting} title={site.name} size="hero" />

        <p className="mt-5 text-balance font-medium text-xl leading-relaxed sm:text-2xl">
          <span className="inline-block text-primary">{site.taglineCn}</span>{" "}
          <span className="inline-block">{site.taglineCnRest}</span>
        </p>

        <p className="mt-4 max-w-md text-pretty text-muted-foreground leading-7">
          {site.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
          <Link
            href="/projects"
            className={cn(
              buttonVariants({
                size: "lg",
                className: "h-12 rounded-full px-5 shadow-glow sm:px-6",
              }),
            )}
          >
            {site.projectsLabel}
            <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/about"
            className={cn(
              buttonVariants({
                size: "lg",
                variant: "outline",
                className: "h-12 rounded-full px-5 backdrop-blur-glass sm:px-6",
              }),
            )}
          >
            {site.contactLabel}
          </Link>
        </div>
      </div>

      <div className="relative z-10 mx-6 mt-8 sm:mx-10 md:w-[46%]">
        <dl className="flex max-w-xl flex-wrap gap-x-6 gap-y-3 border-border border-t pt-5 lg:max-w-md">
          {site.info.map((item) => (
            <div key={item.label} className="flex items-center gap-3 first:w-full">
              <span className="flex w-4 shrink-0 justify-center text-primary">
                {item.icon ? (
                  <item.icon className="size-4" />
                ) : (
                  <span className="block size-2.5 rounded-full bg-primary" />
                )}
              </span>
              <div>
                <dt className="sr-only">{item.label}</dt>
                <dd className="text-muted-foreground text-sm">{item.value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

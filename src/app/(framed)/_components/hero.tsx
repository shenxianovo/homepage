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

        <p className="mt-5 max-w-md text-pretty text-lg text-muted-foreground leading-relaxed">
          {site.description}
        </p>

        {/* Expressive buttons: round at rest, squarer while pressed. */}
        <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
          <Link
            href="/projects"
            className={cn(
              buttonVariants({
                size: "lg",
                className:
                  "press h-14 rounded-[28px] px-6 text-base transition-[border-radius] duration-500 ease-spring hover:bg-primary active:rounded-2xl sm:px-7",
              }),
            )}
          >
            {site.projectsLabel}
            <ArrowRight className="size-5 transition-transform duration-500 ease-spring group-hover/button:translate-x-1" />
          </Link>
          <Link
            href="/about"
            className={cn(
              buttonVariants({
                size: "lg",
                variant: "tonal",
                className: "h-14 rounded-[28px] px-6 text-base active:rounded-2xl sm:px-7",
              }),
            )}
          >
            {site.contactLabel}
          </Link>
        </div>
      </div>

      <div className="relative z-10 mx-6 mt-8 sm:mx-10 md:w-[46%]">
        <dl className="flex max-w-xl flex-wrap gap-2">
          {site.info.map((item) => (
            <div
              key={item.label}
              className="flex h-9 items-center gap-2 rounded-[10px] bg-surface-container px-3 text-muted-foreground text-sm"
            >
              <dt className="sr-only">{item.label}</dt>
              <span className="flex w-4 shrink-0 justify-center text-primary" aria-hidden="true">
                {item.icon ? (
                  <item.icon className="size-4" />
                ) : (
                  <span className="relative flex size-2.5">
                    <span className="absolute inset-0 animate-ping rounded-full bg-primary opacity-60 motion-reduce:hidden" />
                    <span className="relative size-2.5 rounded-full bg-primary" />
                  </span>
                )}
              </span>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

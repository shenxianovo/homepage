import { ArrowRight, ArrowUpRight } from "lucide-react"
import type { CSSProperties } from "react"
import { SmartLink } from "@/components/smart-link"
import { home } from "@/data/site"
import { getProjects } from "@/lib/projects"
import { getSongs } from "@/lib/songs"
import { cn } from "@/lib/utils"

export function HomeLinks() {
  const counts: Partial<Record<(typeof home.links)[number]["id"], string>> = {
    projects: `${getProjects().length} 个项目`,
    playlist: `${getSongs().length} 首歌`,
  }

  return (
    <section aria-label="站点入口" className="relative z-10 mx-6 pb-2 sm:mx-10">
      <ul className="grid gap-3 md:grid-cols-3 lg:gap-4">
        {home.links.map((item, i) => {
          const isExternal = /^https?:\/\//.test(item.href)
          const count = counts[item.id]
          const Arrow = isExternal ? ArrowUpRight : ArrowRight

          return (
            <li key={item.id} className="rise" style={{ "--i": i } as CSSProperties}>
              {/* Hover morphs the card's corners, rounds the icon tile and fills the arrow. */}
              <SmartLink
                href={item.href}
                className="press group grid h-full grid-cols-[auto_1fr] items-start gap-x-4 rounded-panel bg-surface-container p-5 backdrop-blur-glass transition-[border-radius] duration-500 ease-spring hover:rounded-[2rem] focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-4 sm:p-6 md:flex md:flex-col md:gap-4 md:p-5 lg:p-6"
              >
                <div className="flex items-center justify-between md:w-full">
                  <span
                    className={cn(
                      "flex size-12 shrink-0 items-center justify-center rounded-2xl transition-[border-radius,rotate] duration-500 ease-spring group-hover:rotate-[-8deg] group-hover:rounded-3xl",
                      isExternal
                        ? "bg-tertiary-container text-on-tertiary-container"
                        : "bg-primary-container text-on-primary-container",
                    )}
                  >
                    <item.icon className="size-5" />
                  </span>
                  <span className="hidden size-9 items-center justify-center rounded-full text-muted-foreground transition-[background-color,color,rotate] duration-500 ease-spring group-hover:bg-primary group-hover:text-primary-foreground md:flex">
                    <Arrow className="size-4" />
                  </span>
                </div>
                <div className="contents md:flex md:w-full md:min-w-0 md:flex-1 md:flex-col">
                  <div className="flex min-w-0 items-center justify-between gap-2 self-center md:self-auto">
                    <h3 className="font-semibold text-lg">{item.title}</h3>
                    {count ? (
                      <span className="ml-auto text-muted-foreground text-xs md:hidden">
                        {count}
                      </span>
                    ) : null}
                    <Arrow className="size-4 text-primary md:hidden" />
                  </div>
                  <p className="col-span-2 mt-3 flex-1 text-muted-foreground text-sm leading-relaxed md:mt-1">
                    {item.description}
                  </p>
                  {count ? (
                    <p className="mt-3 hidden font-medium text-primary text-xs md:block">{count}</p>
                  ) : null}
                </div>
              </SmartLink>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

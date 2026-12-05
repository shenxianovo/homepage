"use client"

import { Download } from "lucide-react"
import {
  createContext,
  type ReactNode,
  use,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react"
import { resumePage } from "@/data/site"
import { cn } from "@/lib/utils"

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"

type Mode = keyof typeof resumePage.modes
/** Below the phone sticky bar; where a reader's eye is on the page. */
const READING_TOP = 80
const ModeContext = createContext<{ mode: Mode; setMode: (mode: Mode) => void } | null>(null)

/**
 * Holds the brief / full mode for everything inside, so a toggle can sit both
 * above the content (desktop) and in the sticky section bar (phones).
 * Brief mode keeps each entry's headline, summary and tags; full shows everything.
 */
export function ResumeModes({ children, className }: { children: ReactNode; className?: string }) {
  const [mode, setModeState] = useState<Mode>("full")
  const rootRef = useRef<HTMLDivElement>(null)
  const anchor = useRef<{ el: Element; top: number } | null>(null)

  // Switching mode mid-page reflows everything above; keep the entry being read in place.
  const setMode = (next: Mode) => {
    const visible = (el: Element) => {
      const rect = el.getBoundingClientRect()
      return rect.bottom > READING_TOP && rect.top < window.innerHeight
    }
    const root = rootRef.current
    const el =
      [...(root?.querySelectorAll("article") ?? [])].find(visible) ??
      [...(root?.querySelectorAll("section") ?? [])].find(visible)
    anchor.current = el ? { el, top: el.getBoundingClientRect().top } : null
    setModeState(next)
  }

  // biome-ignore lint/correctness/useExhaustiveDependencies: `mode` is the trigger; restore after each switch renders.
  useLayoutEffect(() => {
    const target = anchor.current
    anchor.current = null
    if (!target) return
    // An entry already scrolled past its top lands just below the sticky bar.
    const desired = Math.max(target.top, READING_TOP)
    window.scrollBy(0, target.el.getBoundingClientRect().top - desired)
  }, [mode])

  return (
    <ModeContext value={{ mode, setMode }}>
      <div ref={rootRef} data-mode={mode} className={cn("group/resume", className)}>
        {children}
      </div>
    </ModeContext>
  )
}

export function ModeToggle({ className }: { className?: string }) {
  const context = use(ModeContext)
  if (!context) throw new Error("ModeToggle must be inside ResumeModes")
  const { mode, setMode } = context

  return (
    <fieldset className={cn("flex rounded-full border border-border bg-card p-[3px]", className)}>
      <legend className="sr-only">{resumePage.modesLabel}</legend>
      {(["brief", "full"] as const).map((id) => (
        <button
          key={id}
          type="button"
          aria-pressed={mode === id}
          onClick={() => setMode(id)}
          className={cn(
            "whitespace-nowrap rounded-full px-3 py-1 font-medium text-sm transition-colors lg:px-3.5",
            focusRing,
            mode === id
              ? "bg-primary-soft text-foreground"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {resumePage.modes[id]}
        </button>
      ))}
    </fieldset>
  )
}

export function PrintButton({ className }: { className?: string }) {
  return (
    <button type="button" onClick={() => window.print()} className={cn(className, focusRing)}>
      <Download aria-hidden="true" className="size-4 text-muted-foreground" />
      {resumePage.print}
    </button>
  )
}

type TocSection = { id: string; title: string; entries: number }

/** Section links; the one being read is highlighted. */
export function ResumeToc({ sections, className }: { sections: TocSection[]; className?: string }) {
  const [active, setActive] = useState(sections[0]?.id)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id)
      },
      { rootMargin: "-20% 0px -70% 0px" },
    )
    for (const { id } of sections) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [sections])

  // On phones the links scroll sideways; keep the current one in view.
  useEffect(() => {
    const nav = navRef.current
    const link = nav?.querySelector<HTMLElement>(`[href="#${active}"]`)
    if (!nav || !link || nav.scrollWidth <= nav.clientWidth) return
    nav.scrollTo({
      left: link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2,
      behavior: "smooth",
    })
  }, [active])

  return (
    <nav ref={navRef} aria-label={resumePage.tocLabel} className={cn("relative", className)}>
      <ul className="flex gap-1.5 lg:flex-col lg:gap-0 lg:border-border lg:border-l">
        {sections.map((section) => (
          <li key={section.id} className="shrink-0">
            <a
              href={`#${section.id}`}
              aria-current={active === section.id ? "location" : undefined}
              className={cn(
                "block whitespace-nowrap rounded-full border px-3 py-1.5 text-sm transition-colors lg:-ml-px lg:rounded-none lg:border-0 lg:border-l-2 lg:px-3.5",
                focusRing,
                active === section.id
                  ? "border-primary bg-primary-soft font-semibold text-foreground lg:bg-transparent"
                  : "border-border text-muted-foreground hover:text-foreground lg:border-transparent",
              )}
            >
              {section.title}
              {section.entries > 0 ? (
                <span className="ml-1.5 hidden font-normal text-muted-foreground/70 text-xs lg:inline">
                  {section.entries}
                </span>
              ) : null}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

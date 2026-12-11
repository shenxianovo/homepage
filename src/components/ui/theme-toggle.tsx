"use client"

import { useTheme } from "next-themes"
import { flushSync } from "react-dom"
import { site } from "@/data/site"

/**
 * Two-state light/dark switch. Picking the scheme the system already uses
 * goes back to "system", so one button can still return to following the OS.
 * The new scheme spreads as a circle from the button where View Transitions exist.
 */
export function ThemeToggle() {
  const { resolvedTheme, systemTheme, setTheme } = useTheme()

  function toggle(event: React.MouseEvent<HTMLButtonElement>) {
    const next = resolvedTheme === "dark" ? "light" : "dark"
    const commit = () => flushSync(() => setTheme(next === systemTheme ? "system" : next))

    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      commit()
      return
    }

    // Chrome drops :hover while the transition runs; hold the hover shape until it ends.
    const button = event.currentTarget
    button.dataset.held = ""
    const rect = button.getBoundingClientRect()
    const x = rect.left + rect.width / 2
    const y = rect.top + rect.height / 2
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    const transition = document.startViewTransition(commit)
    transition.finished.finally(() => delete button.dataset.held)
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        {
          duration: 550,
          easing: "cubic-bezier(0.2, 0, 0, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      )
    })
  }

  return (
    <button
      type="button"
      aria-label={site.themeLabel}
      onClick={toggle}
      className="press flex size-10 items-center justify-center rounded-[20px] bg-surface-container-high text-foreground transition-[border-radius] duration-300 ease-emph hover:rounded-[14px] focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 data-held:rounded-[14px]"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="theme-glyph size-5 overflow-visible">
        <mask id="theme-moon-bite">
          <rect x="-4" y="-4" width="32" height="32" fill="#fff" />
          <circle className="bite" cx="17" cy="7" r="7" fill="#000" />
        </mask>
        <circle
          className="core"
          cx="12"
          cy="12"
          r="9"
          fill="currentColor"
          mask="url(#theme-moon-bite)"
        />
        <g className="rays" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M12 1.5v2.5M12 20v2.5M1.5 12H4M20 12h2.5M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M4.6 19.4l1.8-1.8M17.6 6.4l1.8-1.8" />
        </g>
      </svg>
    </button>
  )
}

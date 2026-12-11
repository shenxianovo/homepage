"use client"

import { useEffect } from "react"

/**
 * Material ripple for every `.press` element: a circle grows from the press
 * point and fades on release. One document listener serves the whole site, so
 * components only add the class. Skipped when the visitor prefers less motion.
 */
export function Ripple() {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)")

    function onPointerDown(event: PointerEvent) {
      if (event.button !== 0 || reduced.matches) return
      const host = (event.target as Element).closest<HTMLElement>(".press")
      if (!host || host.matches(":disabled, [aria-disabled='true']")) return

      const rect = host.getBoundingClientRect()
      const size = Math.hypot(rect.width, rect.height) * 2
      const dot = document.createElement("span")
      dot.className = "ripple"
      dot.setAttribute("aria-hidden", "true")
      Object.assign(dot.style, {
        width: `${size}px`,
        height: `${size}px`,
        left: `${event.clientX - rect.left - size / 2}px`,
        top: `${event.clientY - rect.top - size / 2}px`,
      })
      host.append(dot)

      const stop = new AbortController()
      const release = () => {
        stop.abort()
        dot.dataset.out = ""
        setTimeout(() => dot.remove(), 400)
      }
      for (const type of ["pointerup", "pointerleave", "pointercancel"]) {
        host.addEventListener(type, release, { signal: stop.signal })
      }
    }

    document.addEventListener("pointerdown", onPointerDown)
    return () => document.removeEventListener("pointerdown", onPointerDown)
  }, [])

  return null
}

"use client"

import { usePathname } from "next/navigation"
import type { ReactNode } from "react"
import { PageTransition } from "@/components/layout/page-transition"
import { SiteHeader } from "@/components/layout/site-header"
import { cn } from "@/lib/utils"
import { MascotBackground } from "./mascot-background"

/**
 * Persistent frame for the "framed" route group: the rounded cream card with
 * header on top and footer at the bottom. Home caps its minimum height so
 * tall windows don't stretch the artwork; other pages fill the viewport.
 * Lives in the group layout so it is NOT remounted on navigation —
 * only the inner page content swaps. That persistence is what lets the
 * header's layoutId nav pill slide between tabs.
 *
 * The footer arrives from the server layout so it stays out of the client bundle.
 *
 * Per-page differences are derived from the pathname instead of props, since
 * a layout cannot receive props from the page it wraps:
 * - Home (`/`) gets the original masked backdrop across the full frame and an
 *   unpadded main (Hero / HomeLinks manage their spacing).
 * - Every other framed page gets a padded main and no backdrop.
 */
export function FramedShell({ children, footer }: { children: ReactNode; footer: ReactNode }) {
  const pathname = usePathname()
  const isHome = pathname === "/"

  return (
    <div className="flex min-h-dvh justify-center p-4 sm:p-8 print:block print:min-h-0 print:p-0">
      {/* Clip rounded corners without creating a scroll container that traps sticky controls. */}
      <div
        className={cn(
          "relative mx-auto flex w-full max-w-[1480px] flex-col overflow-clip rounded-frame bg-card/60 shadow-md ring-1 ring-border backdrop-blur-sm print:min-h-0 print:rounded-none print:bg-transparent print:shadow-none print:ring-0 print:backdrop-blur-none",
          isHome
            ? "min-h-[min(calc(100dvh-2rem),60rem)] self-start sm:min-h-[min(calc(100dvh-4rem),60rem)]"
            : "min-h-[calc(100dvh-2rem)] sm:min-h-[calc(100dvh-4rem)]",
        )}
      >
        {isHome ? <MascotBackground /> : null}
        <div className="relative z-10 flex flex-1 flex-col">
          <SiteHeader />
          <main
            className={cn(
              "flex flex-1 flex-col",
              !isHome && "px-6 py-10 sm:px-10 md:py-14 print:p-0",
            )}
          >
            <PageTransition>{children}</PageTransition>
          </main>
          {footer}
        </div>
      </div>
    </div>
  )
}

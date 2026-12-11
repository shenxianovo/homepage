"use client"

import { Menu, X } from "lucide-react"
import { motion } from "motion/react"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { SmartLink } from "@/components/smart-link"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { navLinks, site } from "@/data/site"
import { cn } from "@/lib/utils"

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href)
}

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="relative z-20 flex items-center justify-between px-6 py-5 sm:px-10">
      {/* Cookie-shaped avatar: the frame turns on hover while the photo counter-rotates and stays upright. */}
      <SmartLink
        href="/"
        aria-label={site.homeLabel}
        className="group/avatar cookie block size-12 bg-primary-container p-[3px] transition-transform duration-700 ease-spring hover:rotate-[40deg] focus-visible:outline-2 focus-visible:outline-primary"
      >
        <span className="cookie block size-full overflow-hidden">
          <Image
            src={site.avatar}
            alt={site.name}
            width={48}
            height={48}
            priority
            className="size-full object-cover transition-transform duration-700 ease-spring group-hover/avatar:-rotate-[40deg]"
          />
        </span>
      </SmartLink>

      <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-full bg-surface-container p-1 md:flex">
        {navLinks.map((link) => {
          const active = isActive(pathname, link.href)

          return (
            <SmartLink
              key={link.href}
              href={link.href}
              className={cn(
                "relative rounded-full px-4 py-2 font-medium text-sm transition-colors focus-visible:outline-2 focus-visible:outline-primary",
                active
                  ? "text-on-primary-container"
                  : "text-muted-foreground hover:bg-foreground/6 hover:text-foreground",
              )}
            >
              {active ? (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-primary-container"
                  transition={{ type: "spring", stiffness: 420, damping: 26 }}
                />
              ) : null}
              <span className="relative z-10">{link.label}</span>
            </SmartLink>
          )
        })}
      </nav>

      {/* Escape, a press outside or picking a link closes the menu; focus returns to the trigger. */}
      <Popover open={open} onOpenChange={setOpen}>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <PopoverTrigger
            aria-label={site.menuLabel}
            className="press flex size-10 items-center justify-center rounded-[20px] bg-surface-container-high transition-[border-radius] duration-300 ease-emph aria-expanded:rounded-[14px] md:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </PopoverTrigger>
        </div>

        <PopoverContent
          inline
          aria-label={site.menuLabel}
          className="absolute inset-x-4 top-full z-30 mt-2 w-auto gap-1 rounded-panel p-2 ring-0 md:hidden"
        >
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <SmartLink
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "press rounded-2xl px-4 py-3 font-medium text-sm",
                  isActive(pathname, link.href) && "bg-primary-container text-on-primary-container",
                )}
              >
                {link.label}
              </SmartLink>
            ))}
          </nav>
        </PopoverContent>
      </Popover>
    </header>
  )
}

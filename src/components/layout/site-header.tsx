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

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="relative z-20 flex items-center justify-between px-6 py-5 sm:px-10 print:hidden">
      <SmartLink href="/" className="flex items-center" aria-label={site.homeLabel}>
        <Image
          src={site.avatar}
          alt={site.name}
          width={44}
          height={44}
          priority
          className="size-11 rounded-full object-cover ring-1 ring-border"
        />
      </SmartLink>

      <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 md:flex">
        {navLinks.map((link) => {
          const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href)

          return (
            <SmartLink
              key={link.href}
              href={link.href}
              className={cn(
                "relative rounded-full px-4 py-2 font-medium text-sm transition-colors",
                active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {active ? (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-primary-soft"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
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
            className="flex size-9 items-center justify-center rounded-full border border-border md:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </PopoverTrigger>
        </div>

        <PopoverContent
          inline
          aria-label={site.menuLabel}
          className="absolute inset-x-4 top-full z-30 mt-2 w-auto gap-1 rounded-lg border border-border p-3 ring-0 md:hidden"
        >
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <SmartLink
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-2.5 font-medium text-sm hover:bg-muted"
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

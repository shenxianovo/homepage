"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { site } from "@/data/site"

/** Both icons are rendered; the `.dark` class set before first paint picks one, so no mount check is needed. */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <Button
      variant="ghost"
      size="icon-lg"
      aria-label={site.themeLabel}
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="rounded-full border-border text-foreground transition-transform hover:-translate-y-0.5 dark:hover:bg-muted"
    >
      <Sun className="theme-icon dark:hidden" />
      <Moon className="theme-icon hidden dark:block" />
    </Button>
  )
}

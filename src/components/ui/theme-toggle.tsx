"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

/** Both icons are rendered; the `.dark` class set before first paint picks one, so no mount check is needed. */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <button
      type="button"
      aria-label="切换主题"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="flex size-9 items-center justify-center rounded-full border border-border text-foreground transition-transform hover:-translate-y-0.5 hover:bg-muted"
    >
      <Sun className="theme-icon size-4 dark:hidden" />
      <Moon className="theme-icon hidden size-4 dark:block" />
    </button>
  )
}

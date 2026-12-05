import { SocialLinks } from "@/components/layout/social-links"
import { site } from "@/data/site"

export function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="flex flex-col items-center justify-between gap-5 px-6 py-8 sm:flex-row sm:px-10 print:hidden">
      <p className="text-muted-foreground text-sm">
        © {year} {site.name}
      </p>
      <SocialLinks variant="icon" />
    </footer>
  )
}

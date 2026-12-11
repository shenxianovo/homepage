import { SmartLink } from "@/components/smart-link"
import { socials } from "@/data/site"
import { cn } from "@/lib/utils"

type SocialLinksProps = {
  /** `pill` shows icon + label (About page); `icon` shows icon only (footer). */
  variant: "pill" | "icon"
  className?: string
}

/**
 * Renders the site's social links from `data/site.ts`. SmartLink handles the
 * mailto vs external distinction, so the Email entry correctly opens a mail
 * client instead of a blank tab.
 */
export function SocialLinks({ variant, className }: SocialLinksProps) {
  if (variant === "pill") {
    return (
      <div className={cn("flex flex-wrap gap-3", className)}>
        {socials.map((s) => (
          <SmartLink
            key={s.label}
            href={s.href}
            className="press flex h-12 items-center gap-2.5 rounded-2xl bg-surface-container-high px-5 font-medium text-sm transition-[border-radius] duration-500 ease-spring hover:rounded-[24px] focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
          >
            <s.icon className="size-4 text-primary" />
            {s.label}
          </SmartLink>
        ))}
      </div>
    )
  }

  return (
    <div className={cn("flex items-center gap-2", className)}>
      {socials.map((s) => (
        <SmartLink
          key={s.label}
          href={s.href}
          aria-label={s.label}
          className="press flex size-10 items-center justify-center rounded-[12px] bg-surface-container-high text-foreground transition-[border-radius] duration-500 ease-spring hover:rounded-[20px] focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
        >
          <s.icon className="size-4" />
        </SmartLink>
      ))}
    </div>
  )
}

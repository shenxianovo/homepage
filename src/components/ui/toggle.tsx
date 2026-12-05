"use client"

import { Toggle as TogglePrimitive } from "@ui-sdk/react/toggle"
import { cva, type VariantProps } from "class-variance-authority"
import type * as React from "react"
import { cn, type WithClassName } from "@/lib/utils"

/**
 * The site's pill toggles. `segment` sits inside a bordered track and lights up
 * softly; `chip` stands alone and fills with the primary color when pressed.
 * Heights and padding differ per page, so callers set them.
 */
const toggleVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full font-medium text-sm transition-colors focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        segment:
          "text-muted-foreground hover:text-foreground aria-pressed:bg-primary-soft aria-pressed:text-foreground",
        chip: "border border-border text-muted-foreground hover:bg-muted hover:text-foreground aria-pressed:border-transparent aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-pressed:shadow-glow",
      },
    },
    defaultVariants: {
      variant: "chip",
    },
  },
)

function Toggle({
  className,
  variant,
  ...props
}: WithClassName<React.ComponentProps<typeof TogglePrimitive>> &
  VariantProps<typeof toggleVariants>) {
  return <TogglePrimitive className={cn(toggleVariants({ variant }), className)} {...props} />
}

export { Toggle, toggleVariants }

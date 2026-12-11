"use client"

import { Toggle as TogglePrimitive } from "@ui-sdk/react/toggle"
import { cva, type VariantProps } from "class-variance-authority"
import type * as React from "react"
import { cn, type WithClassName } from "@/lib/utils"

/**
 * The site's toggles, Material 3 Expressive style: tonal at rest, filled with
 * the primary color when pressed, and the pressed one morphs into a full pill.
 * - `connected`: a button group whose segments sit 2px apart; the ends are
 *   round and the inner corners square until a segment is picked.
 * - `chip`: a standalone toggle.
 * Heights and padding differ per page, so callers set them.
 */
const toggleVariants = cva(
  "press inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap bg-surface-container-high font-medium text-muted-foreground text-sm transition-[border-radius,background-color,color] duration-500 ease-spring hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 aria-pressed:rounded-[20px] aria-pressed:bg-primary aria-pressed:text-primary-foreground [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        connected: "rounded-[8px] first:rounded-l-[20px] last:rounded-r-[20px]",
        chip: "rounded-[12px]",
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

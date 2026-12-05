"use client"

import {
  ToggleGroup as ToggleGroupPrimitive,
  Toggle as TogglePrimitive,
} from "@ui-sdk/react/toggle"
import type { VariantProps } from "class-variance-authority"
import * as React from "react"
import { toggleVariants } from "@/components/ui/toggle"
import { cn, type WithClassName } from "@/lib/utils"

type Variant = VariantProps<typeof toggleVariants>["variant"]

const ToggleGroupContext = React.createContext<Variant>(undefined)

/** One tab stop; arrow keys move between items. Layout comes from `className`. */
function ToggleGroup({
  className,
  variant,
  children,
  ...props
}: Omit<React.ComponentProps<typeof ToggleGroupPrimitive>, "children" | "className"> & {
  className?: string
  children?: React.ReactNode
  variant?: Variant
}) {
  return (
    <ToggleGroupPrimitive className={cn("flex", className)} {...props}>
      <ToggleGroupContext value={variant}>{children}</ToggleGroupContext>
    </ToggleGroupPrimitive>
  )
}

function ToggleGroupItem({
  className,
  variant,
  ...props
}: WithClassName<React.ComponentProps<typeof TogglePrimitive>> & { variant?: Variant }) {
  const groupVariant = React.use(ToggleGroupContext)

  return (
    <TogglePrimitive
      className={cn(toggleVariants({ variant: groupVariant ?? variant }), className)}
      {...props}
    />
  )
}

export { ToggleGroup, ToggleGroupItem }

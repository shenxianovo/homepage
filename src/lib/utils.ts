import { type ClassValue, clsx } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// Keep custom radius utilities in the same conflict group as rounded-lg/full,
// so component defaults can still be overridden through className.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      radius: ["panel", "frame"],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * UI SDK parts also accept `className` as a function of their state. Wrappers that
 * merge classes with `cn` would silently drop it, so they accept strings only.
 */
export type WithClassName<P> = Omit<P, "className"> & { className?: string }

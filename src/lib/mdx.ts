import type { ComponentType } from "react"
import { Fragment, jsx, jsxs } from "react/jsx-runtime"

export type MdxComponents = Record<string, ComponentType<never>>

type MdxModule = {
  default: ComponentType<{ components?: MdxComponents }>
}

/** Turns Velite's compiled `s.mdx()` code into a component. */
export function compileMdx(code: string) {
  // The code is generated at build time from MDX files in this repository.
  return (new Function(code)({ Fragment, jsx, jsxs }) as MdxModule).default
}

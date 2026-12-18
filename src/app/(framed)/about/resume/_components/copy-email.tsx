"use client"

import { Check, Copy } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { resumePage } from "@/data/site"

const { address, label, done } = resumePage.copyEmail

/** The email address with a copy button; the address reads "copied" for two seconds after. */
export function CopyEmail() {
  const [copied, setCopied] = useState(false)
  const addressRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timer)
  }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(address)
      setCopied(true)
    } catch {
      // Clipboard blocked or missing: select the address so it can be copied by hand.
      if (addressRef.current) getSelection()?.selectAllChildren(addressRef.current)
    }
  }

  const Icon = copied ? Check : Copy
  return (
    <div className="flex h-11 items-center justify-between gap-1 rounded-2xl bg-surface-container pr-1 pl-4 text-sm">
      <span ref={addressRef} role="status" className="min-w-0 truncate">
        {copied ? done : address}
      </span>
      <button
        type="button"
        onClick={copy}
        aria-label={label}
        title={label}
        className="press flex size-9 shrink-0 items-center justify-center rounded-[12px] text-muted-foreground transition-[border-radius] duration-500 ease-spring hover:rounded-[18px] focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
      >
        <Icon
          aria-hidden="true"
          className={copied ? "size-4 text-primary-dark dark:text-primary" : "size-4"}
        />
      </button>
    </div>
  )
}

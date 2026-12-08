"use client"

import { Check, Clipboard } from "lucide-react"
import { useCopyButton } from "fumadocs-ui/utils/use-copy-button"

import { cn } from "@/lib/utils"

/**
 * A value the reader types into the Portal, with a button that copies it. The
 * value is a prop, not children, so MDX keeps `{{ … }}` templates as text.
 * `plain` shows a sentence as text rather than as code. The icon is the one
 * Fumadocs gives its code blocks, so every copy button on a page looks alike.
 */
export function CopyValue({ value, plain }: { value: string; plain?: boolean }) {
  const [copied, onClick] = useCopyButton(() => navigator.clipboard.writeText(value))
  const Icon = copied ? Check : Clipboard

  return (
    <span className="inline">
      {plain ? <span>{value}</span> : <code>{value}</code>}
      <button
        type="button"
        onClick={onClick}
        aria-label={copied ? "Copied" : `Copy ${value}`}
        title={copied ? "Copied" : "Copy"}
        className={cn(
          "ms-1 inline-flex size-5 translate-y-0.5 items-center justify-center rounded align-baseline",
          "text-fd-muted-foreground transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground",
          copied && "text-fd-primary",
        )}
      >
        <Icon className="size-3.5" />
      </button>
    </span>
  )
}

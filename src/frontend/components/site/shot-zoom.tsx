"use client"

import * as Dialog from "@radix-ui/react-dialog"
import { Maximize2, X } from "lucide-react"
import Image from "next/image"
import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

/**
 * Opens a Portal screenshot over the page, whole and as wide as the window allows up to its own size. On the page a
 * screenshot is cropped and scaled to the column, which leaves the Portal's text too small to read; here it is not
 * cropped, and it scrolls when it is taller than the window. Below `sm` it keeps two thirds of its own width and
 * scrolls sideways, so the text stays readable on a phone.
 */
export function ShotZoom({
  src,
  srcDark,
  alt,
  caption,
  width,
  height,
  children,
}: {
  src: string
  srcDark?: string
  alt: string
  caption?: string
  width: number
  height: number
  children: ReactNode
}) {
  const imageClass = "h-auto w-[1165px] max-w-none sm:w-full sm:max-w-[1747px]"

  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label={`Enlarge: ${alt}`}
          className="group relative block w-full cursor-zoom-in text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          {children}
          <span className="pointer-events-none absolute right-3 bottom-3 flex items-center gap-1.5 rounded-md border bg-background/90 px-2 py-1 text-xs text-muted-foreground opacity-0 shadow-sm backdrop-blur-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
            <Maximize2 className="h-3.5 w-3.5" />
            Enlarge
          </span>
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-0 z-50 overflow-auto p-4 focus:outline-none sm:p-10"
        >
          <Dialog.Title className="sr-only">{alt}</Dialog.Title>
          <Dialog.Close
            aria-label="Close"
            className="fixed top-3 right-3 z-10 rounded-full border bg-background/90 p-2 text-foreground shadow-md backdrop-blur-sm transition-colors hover:bg-background focus-visible:outline-2 focus-visible:outline-ring"
          >
            <X className="h-5 w-5" />
          </Dialog.Close>

          <Dialog.Close asChild>
            <div className="flex min-h-full cursor-zoom-out flex-col items-start justify-center gap-3 sm:items-center">
              <div className="overflow-hidden rounded-lg border shadow-2xl">
                <Image
                  src={src}
                  alt={alt}
                  width={width}
                  height={height}
                  className={cn(imageClass, srcDark && "dark:hidden")}
                />
                {srcDark ? (
                  <Image
                    src={srcDark}
                    alt={alt}
                    width={width}
                    height={height}
                    className={cn(imageClass, "hidden dark:block")}
                  />
                ) : null}
              </div>
              {caption ? (
                <p className="max-w-3xl text-center text-sm text-white/75">{caption}</p>
              ) : null}
            </div>
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

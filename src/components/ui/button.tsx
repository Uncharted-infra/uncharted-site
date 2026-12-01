import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import * as React from "react"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-base text-center text-sm font-base transition-[background-color,box-shadow,translate] motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 max-sm:min-h-touch-target max-sm:min-w-touch-target [@media(pointer:coarse)]:min-h-touch-target [@media(pointer:coarse)]:min-w-touch-target disabled:pointer-events-none data-disabled:pointer-events-none data-disabled:border-dashed data-disabled:bg-sand-deep data-disabled:text-foreground data-disabled:shadow-none",
  {
    variants: {
      variant: {
        default:
          "text-main-foreground bg-main border-2 border-border shadow-shadow hover:shadow-none active:shadow-none motion-safe:hover:translate-x-boxShadowX motion-safe:hover:translate-y-boxShadowY motion-safe:active:translate-x-boxShadowX motion-safe:active:translate-y-boxShadowY",
        noShadow: "text-main-foreground bg-main border-2 border-border",
        neutral:
          "bg-secondary-background text-foreground border-2 border-border shadow-shadow hover:shadow-none active:shadow-none motion-safe:hover:translate-x-boxShadowX motion-safe:hover:translate-y-boxShadowY motion-safe:active:translate-x-boxShadowX motion-safe:active:translate-y-boxShadowY",
        reverse:
          "text-main-foreground bg-main border-2 border-border hover:shadow-shadow motion-safe:hover:translate-x-reverseBoxShadowX motion-safe:hover:translate-y-reverseBoxShadowY",
      },
      size: {
        default: "min-h-10 px-4 py-1",
        xs: "min-h-8 px-2.5 py-1 text-xs [&_svg]:size-3.5",
        sm: "min-h-9 px-3 py-1",
        lg: "min-h-touch-target px-8 py-1",
        icon: "size-10",
        "icon-xs": "size-8 [&_svg]:size-3.5",
        "icon-sm": "size-9",
        "icon-lg": "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
)

function Button({
  className,
  variant,
  size,
  render,
  nativeButton,
  ...props
}: React.ComponentProps<typeof ButtonPrimitive> &
  VariantProps<typeof buttonVariants>) {
  const classes = cn(buttonVariants({ variant, size, className }))

  // Anchors passed through `render` are links, not buttons. Rendering them with
  // Base UI's Button forces `role="button"` and logs a nativeButton warning.
  if (isLinkRender(render)) {
    return React.cloneElement(render, {
      ...props,
      className: cn(classes, render.props.className),
      "data-slot": "button",
    } as React.HTMLAttributes<HTMLElement>)
  }

  return (
    <ButtonPrimitive
      data-slot="button"
      className={classes}
      render={render}
      nativeButton={nativeButton}
      {...props}
    />
  )
}

function isLinkRender(
  render: React.ComponentProps<typeof ButtonPrimitive>["render"],
): render is React.ReactElement<{ className?: string }> {
  if (render == null || typeof render === "function" || !React.isValidElement(render)) {
    return false
  }
  if (render.type === "a") return true
  const href = (render.props as { href?: unknown }).href
  return typeof href === "string"
}

export { Button, buttonVariants }

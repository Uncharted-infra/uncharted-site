import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "kit-field h-touch-target w-full md:h-10 [@media(pointer:coarse)]:h-touch-target file:inline-flex file:border-0 file:bg-transparent file:text-sm file:font-bold file:text-foreground",
        className
      )}
      {...props}
    />
  )
}

export { Input }

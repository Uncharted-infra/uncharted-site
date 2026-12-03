"use client";

import type { ComponentProps } from "react";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { Button } from "@/components/shared-kit/controls";
import { MotionBoundary } from "@/components/shared-kit/motion";
import { cn } from "@/lib/utils";

export function NBButton({ className, disabled, ...props }: Omit<ComponentProps<typeof Button>, "render" | "variant">) {
  const reduced = useReducedMotion();
  return <MotionBoundary><span className={cn("relative isolate inline-flex rounded-base", !disabled && "bg-black")}>
    <Button {...props} disabled={disabled} variant="noShadow" className={cn("relative -left-1 -top-1 whitespace-normal transition-none", disabled && "left-0 top-0", className)}
      render={<m.button initial={false} whileTap={!disabled && reduced === false ? { x: 4, y: 4 } : undefined} transition={{ duration: 0.12, ease: "easeOut" }} />} />
  </span></MotionBoundary>;
}

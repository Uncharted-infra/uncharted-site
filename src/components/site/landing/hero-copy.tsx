"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { MotionBoundary } from "@/components/shared-kit/motion";
import { buttonVariants } from "@/components/ui/button";

const mapOrigin = process.env.NEXT_PUBLIC_MAP_ORIGIN ?? "http://localhost:3001";

export function HeroCopy() {
  const reduced = useReducedMotion();
  return (
    <MotionBoundary><div className="grid justify-items-start gap-6">
      <p className="uc-eyebrow">For scoop shops &amp; Instagram bakers</p>
      <h1 className="max-w-xl text-balance">Less admin.<br />More good stuff.</h1>
      <p className="max-w-md">You make the treats. Uncharted helps with the orders, the pickup rush, and the question of what to make next.</p>
      <div className="uc-actions">
        <m.a href={`${mapOrigin}/signup`} tabIndex={0} whileTap={reduced === false ? { scale: 0.98 } : undefined} transition={{ duration: 0.12, ease: "easeOut" }} className={buttonVariants({ size: "lg" })}>Sign up</m.a>
        <a href="#agent" className={buttonVariants({ size: "lg", variant: "neutral" })}>Meet the assistant <span aria-hidden="true">↘</span></a>
      </div>
      <p className="text-sm">Free while we build. Made with independent sellers.</p>
    </div></MotionBoundary>
  );
}

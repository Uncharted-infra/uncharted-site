"use client";

import type { ReactNode } from "react";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { Card, CardContent } from "@/components/shared-kit/controls";
import { MotionBoundary } from "@/components/shared-kit/motion";

export function StickerCard({ title, children, tilt = "left" }: { title: string; children: ReactNode; tilt?: "left" | "right" | "none" }) {
  const reduced = useReducedMotion();
  const rotation = tilt === "left" ? -2 : tilt === "right" ? 2 : 0;
  return <MotionBoundary><m.div initial={false} style={{ rotate: rotation }} whileHover={reduced === false ? { rotate: 0, y: -4 } : undefined} transition={{ duration: 0.2, ease: "easeOut" }}>
    <Card className="h-full"><CardContent className="grid gap-4"><h3>{title}</h3>{children}</CardContent></Card>
  </m.div></MotionBoundary>;
}

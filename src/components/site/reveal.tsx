import { MotionSurface } from "@/components/shared-kit/motion-surface";

export function Reveal({ children, className }: { children: React.ReactNode; className?: string; delay?: number }) {
  return <MotionSurface className={className}>{children}</MotionSurface>;
}

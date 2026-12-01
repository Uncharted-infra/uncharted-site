import type { LucideIcon } from "lucide-react";
import { StatusBadge } from "@/components/shared-kit/controls";
import { Reveal } from "@/components/site/reveal";
import { cn } from "@/lib/utils";

export type FeatureChip = { icon: LucideIcon; label: string };

export function FeatureRow({
  id,
  chips,
  title,
  body,
  action,
  reverse,
  children,
}: {
  id: string;
  chips: FeatureChip[];
  title: string;
  body: string;
  action?: React.ReactNode;
  reverse?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn(
        "grid scroll-mt-24 items-center gap-8 py-12 lg:gap-12",
        reverse ? "lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]" : "lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"
      )}
    >
      <Reveal className={cn("grid max-w-prose justify-items-start gap-4", reverse && "lg:order-last")}>
        <div className="uc-actions">
          {chips.map(({ icon: Icon, label }) => (
            <StatusBadge key={label}><Icon aria-hidden="true" size={12} />{label}</StatusBadge>
          ))}
        </div>
        <h2 id={`${id}-heading`}>{title}</h2>
        <p>{body}</p>
        {action}
      </Reveal>
      <Reveal delay={120} className="min-w-0">{children}</Reveal>
    </section>
  );
}

import { StatusBadge } from "@/components/shared-kit/controls";
import { buttonVariants } from "@/components/ui/button";

const mapOrigin = process.env.NEXT_PUBLIC_MAP_ORIGIN ?? "http://localhost:3001";

export function PageHeader({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body: string;
}) {
  return (
    <section className="grid justify-items-start gap-6 pt-10">
      <StatusBadge tone="info">{eyebrow}</StatusBadge>
      <h1 className="max-w-3xl text-balance">{title}</h1>
      <p className="max-w-prose">{body}</p>
      <div className="uc-actions">
        <a href={`${mapOrigin}/signup`} className={buttonVariants({ size: "lg" })}>Sign up</a>
        <a href={`${mapOrigin}/dashboard`} className={buttonVariants({ size: "lg", variant: "neutral" })}>See the demo</a>
      </div>
    </section>
  );
}

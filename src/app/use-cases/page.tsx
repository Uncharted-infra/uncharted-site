import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { CompactCta } from "@/components/site/landing/compact-cta";
import { ModuleBadge, MODULES, type ModuleId } from "@/components/site/use-cases/modules";
import { ShopTypes } from "@/components/site/use-cases/shop-types";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Use cases",
  description:
    "How bakeries, scoop shops, candy makers, patisseries, and cake studios run on Uncharted.",
};

const JOBS: { title: string; body: string; module: ModuleId; fill: string }[] = [
  {
    title: "Plan tomorrow's bake",
    body: "Best sellers and sell-out times tell you how much of each thing to make.",
    module: "overview",
    fill: "bg-main text-main-foreground",
  },
  {
    title: "Run the pickup rush",
    body: "Every order in pickup order, so the counter knows who's next.",
    module: "orders",
    fill: "bg-blue",
  },
  {
    title: "Reorder before you run out",
    body: "Ingredients count down with each sale. You get told what to order, and when.",
    module: "inventory",
    fill: "bg-secondary-background",
  },
  {
    title: "Pick the next flavor",
    body: "See what's climbing across every shop on Uncharted, then make it first.",
    module: "flavor-lab",
    fill: "bg-sand-deep",
  },
  {
    title: "Take orders without a website",
    body: "Your menu, hours, and pickup details on a storefront in about ten minutes.",
    module: "storefront",
    fill: "bg-blue",
  },
  {
    title: "Know your busiest hours",
    body: "Revenue by day and hour, so staffing and batches follow real demand.",
    module: "overview",
    fill: "bg-secondary-background",
  },
];

export default function UseCasesPage() {
  return (
    <div className="flex flex-col">
      <PageHeader
        eyebrow="Use cases"
        title={
          <>
            Made for shops <span className="bg-main px-2 text-main-foreground">like yours</span>
          </>
        }
        body="Every counter runs differently. Here's how Uncharted fits the way your shop already works."
      />

      <section
        aria-labelledby="by-shop-heading"
        className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-24"
      >
        <Reveal>
          <h2
            id="by-shop-heading"
            className="mb-8 font-mono text-xs font-bold tracking-wide text-muted-foreground uppercase"
          >
            By kind of shop
          </h2>
        </Reveal>
        <ShopTypes />
      </section>

      <section
        aria-labelledby="by-job-heading"
        className="mx-auto w-full max-w-7xl px-5 pb-16 sm:px-8 sm:pb-24"
      >
        <Reveal>
          <h2
            id="by-job-heading"
            className="font-display text-4xl font-extrabold tracking-tight text-balance sm:text-5xl"
          >
            By the job in front of you
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {JOBS.map((j, i) => (
            <Reveal key={j.title} delay={(i % 3) * 80} className="h-full">
              <Link href={MODULES[j.module].href} className="group block h-full">
                <Card
                  className={cn(
                    "h-full transition-transform group-hover:translate-x-boxShadowX group-hover:translate-y-boxShadowY group-hover:shadow-none",
                    j.fill
                  )}
                >
                  <CardContent className="flex h-full flex-col items-start">
                    <ModuleBadge id={j.module} />
                    <p className="mt-5 font-display text-2xl font-extrabold">{j.title}</p>
                    <p className="mt-2 flex-1 font-medium opacity-80">{j.body}</p>
                    <span className="mt-6 inline-flex items-center gap-1 text-sm font-bold">
                      See it in Product <ArrowRight className="size-4" strokeWidth={2.5} />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="h-8 sm:h-12" />
      <CompactCta />
    </div>
  );
}

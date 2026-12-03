import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { CompactCta } from "@/components/site/landing/compact-cta";
import { ModuleBadge, MODULES, type ModuleId } from "@/components/site/use-cases/modules";
import { ShopTypes } from "@/components/site/use-cases/shop-types";
import { Card, CardContent } from "@/components/shared-kit/controls";

export const metadata: Metadata = {
  title: "Use cases",
  description:
    "A day with Uncharted for independent scoop shops and Instagram bakers.",
};

const JOBS: { title: string; body: string; module: ModuleId }[] = [
  {
    title: "Plan your next batch",
    body: "Ask what might sell next, with the inputs and limits beside the answer.",
    module: "assistant",
  },
  {
    title: "Run the pickup rush",
    body: "Every order in pickup order, so the counter knows who's next.",
    module: "orders",
  },
  {
    title: "Bring your menu online",
    body: "Import your items and add the pickup details customers need.",
    module: "menu",
  },
  {
    title: "Choose your next drop",
    body: "Start from your own menu and recent orders, not a network-wide trend claim.",
    module: "assistant",
  },
  {
    title: "Take orders without a website",
    body: "One link for your menu, hours, and pickup details. Share it in your bio.",
    module: "storefront",
  },
  {
    title: "Keep your team together",
    body: "Owner, manager, and staff roles keep daily shop work with the right people.",
    module: "orders",
  },
];

export default function UseCasesPage() {
  return (
    <div className="flex flex-col">
      <PageHeader
        eyebrow="Use cases"
        title="Made for shops like yours"
        body="Every counter runs differently. Here's how Uncharted fits the way your shop already works."
      />

      <section
        aria-labelledby="by-shop-heading"
        className="mx-auto w-full py-16 sm:py-24"
      >
        <Reveal>
          <h2
            id="by-shop-heading"
            className="mb-8"
          >
            By kind of shop
          </h2>
        </Reveal>
        <ShopTypes />
      </section>

      <section
        aria-labelledby="by-job-heading"
        className="mx-auto w-full pb-16 sm:pb-24"
      >
        <Reveal>
          <h2 id="by-job-heading">
            By the job in front of you
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {JOBS.map((j, i) => (
            <Reveal key={j.title} delay={(i % 3) * 80} className="h-full">
              <Link href={MODULES[j.module].href} className="block h-full">
                <Card className="h-full">
                  <CardContent className="flex h-full flex-col items-start">
                    <ModuleBadge id={j.module} />
                    <h3 className="mt-4">{j.title}</h3>
                    <p className="mt-2 flex-1 font-base">{j.body}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold underline">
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

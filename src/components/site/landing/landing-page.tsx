"use client";

import type { FlavorTrend } from "@/lib/data";
import { Door } from "@/components/site/door/door";
import { Benefits } from "./benefits";
import { CompactCta } from "./compact-cta";
import { DemoProvider, useDemo } from "./demo/demo-context";
import { Faq } from "./faq";
import { Hero } from "./hero";
import { Tagline } from "./tagline";
import { UseCasesTeaser } from "./use-cases-teaser";

function DoorOnHome({
  door,
}: {
  door: {
    name: string;
    hours: Record<string, string>;
    menu: { id: string; name: string; priceCents: number; description: string }[];
  };
}) {
  const { setTab } = useDemo();
  return (
    <div id="door" className="scroll-mt-16">
      <Door {...door} onPlaced={() => setTab("orders")} />
    </div>
  );
}

export function LandingPage({
  flavors,
  door,
}: {
  flavors: FlavorTrend[];
  door: {
    name: string;
    hours: Record<string, string>;
    menu: { id: string; name: string; priceCents: number; description: string }[];
  } | null;
}) {
  return (
    <DemoProvider flavors={flavors}>
      <div className="flex flex-col">
        <Hero />
        {door ? <DoorOnHome door={door} /> : null}
        <Tagline />
        <Benefits />
        <UseCasesTeaser />
        <Faq />
        <div className="h-16 sm:h-24" />
        <CompactCta />
      </div>
    </DemoProvider>
  );
}

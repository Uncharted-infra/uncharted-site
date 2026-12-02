"use client";

import { flushSync } from "react-dom";
import type { FlavorTrend } from "@/lib/data";
import { Door } from "@/components/site/door/door";
import { Benefits } from "./benefits";
import { CompactCta } from "./compact-cta";
import { DemoProvider, useDemo } from "./demo/demo-context";
import { Faq } from "./faq";
import { Hero } from "./hero";
import { LeadSignupSection } from "./lead-signup-section";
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

  function viewOrder() {
    flushSync(() => setTab("orders"));
    const selectedTab = document.getElementById("demo")?.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]');
    selectedTab?.focus({ preventScroll: true });
    selectedTab?.scrollIntoView({ block: "center" });
  }

  return (
    <div id="door" className="scroll-mt-16">
      <Door {...door} onPlaced={() => setTab("orders")} onViewOrder={viewOrder} />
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
        <LeadSignupSection />
        <div className="h-16 sm:h-24" />
        <CompactCta />
      </div>
    </DemoProvider>
  );
}

"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { useDemo, type DemoTab } from "./demo-context";
import { DemoSidebar } from "./demo-sidebar";
import { FlavorsTab } from "./tabs/flavors-tab";
import { InventoryTab } from "./tabs/inventory-tab";
import { OrdersTab } from "./tabs/orders-tab";
import { OverviewTab } from "./tabs/overview-tab";

const TITLES: Record<DemoTab, string> = {
  overview: "Overview",
  orders: "Orders",
  inventory: "Inventory",
  flavors: "Flavor Lab",
};

export function DemoShell({ compact }: { compact?: boolean }) {
  const { tab } = useDemo();
  return (
    <div
      className={cn(
        "flex w-full bg-sand-deep",
        compact ? "h-[420px]" : "h-[640px]"
      )}
    >
      <div className="hidden border-r-2 border-border md:block">
        <DemoSidebar />
      </div>
      <div className="m-3 ml-0 flex min-w-0 flex-1 flex-col overflow-hidden rounded-base border-2 border-border bg-secondary-background shadow-shadow max-md:ml-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-border px-3 py-3 sm:px-5">
          <div className="flex flex-wrap items-baseline gap-2">
            <h3 className="font-display text-panel-sm font-heading">{TITLES[tab]}</h3>
            <Link
              href="/#door"
              className="hidden font-mono text-xs font-bold text-muted-foreground underline sm:inline"
            >
              Shop door
            </Link>
          </div>
          <span className="rounded-base border-2 border-border bg-background px-2 py-0.5 font-mono text-xs font-bold">
            Demo · Last 7 days
          </span>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto">
          {tab === "overview" && <OverviewTab />}
          {tab === "orders" && <OrdersTab />}
          {tab === "inventory" && <InventoryTab />}
          {tab === "flavors" && <FlavorsTab />}
        </div>
      </div>
    </div>
  );
}

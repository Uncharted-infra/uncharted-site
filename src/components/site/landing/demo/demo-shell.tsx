"use client";

import Link from "next/link";
import { Button, Card, CardContent, CardHeader, StatusBadge } from "@/components/shared-kit/controls";
import { useDemo, type DemoTab } from "./demo-context";
import { SHOP_NAME } from "./mock-data";
import { FlavorsTab } from "./tabs/flavors-tab";
import { InventoryTab } from "./tabs/inventory-tab";
import { OrdersTab } from "./tabs/orders-tab";
import { OverviewTab } from "./tabs/overview-tab";

const TABS: { id: DemoTab; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "orders", label: "Orders" },
  { id: "inventory", label: "Inventory" },
  { id: "flavors", label: "Flavor Lab" },
];

export function DemoShell() {
  const { tab, setTab } = useDemo();
  return (
    <Card className="min-w-0">
      <CardHeader>
        <div className="uc-between">
          <h2>{SHOP_NAME}</h2>
          <StatusBadge tone="muted">Fictional dashboard</StatusBadge>
        </div>
      </CardHeader>
      <CardContent className="grid min-w-0 gap-6">
        <div role="group" aria-label="Dashboard demo views" className="uc-actions">
          {TABS.map(({ id, label }) => (
            <Button key={id} size="lg" variant={id === tab ? "default" : "neutral"} type="button" aria-pressed={id === tab} onClick={() => setTab(id)}>{label}</Button>
          ))}
        </div>
        <div className="uc-between">
          <h3>{TABS.find(({ id }) => id === tab)?.label}</h3>
          <Link href="/#door" className="underline">Shop door</Link>
        </div>
        <div className="max-h-[34rem] min-w-0 overflow-auto">
          {tab === "overview" && <OverviewTab />}
          {tab === "orders" && <OrdersTab />}
          {tab === "inventory" && <InventoryTab />}
          {tab === "flavors" && <FlavorsTab />}
        </div>
      </CardContent>
    </Card>
  );
}

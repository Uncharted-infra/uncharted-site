"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, StatusBadge, Tabs } from "@/components/shared-kit/controls";
import { useDemo, type DemoTab } from "./demo-context";
import { SHOP_NAME } from "./mock-data";
import { OrdersTab } from "./tabs/orders-tab";

const TABS = [
  { value: "orders", label: "Orders", Panel: OrdersTab },
] satisfies { value: DemoTab; label: string; Panel: React.ComponentType }[];

export function DemoShell() {
  const { tab, setTab } = useDemo();
  return (
    <Card className="min-w-0">
      <CardHeader>
        <div className="uc-between">
          <h2>{SHOP_NAME}</h2>
          <StatusBadge tone="muted">Fictional pickup demo</StatusBadge>
        </div>
      </CardHeader>
      <CardContent className="grid min-w-0 gap-6">
        <Tabs<DemoTab>
          value={tab}
          onValueChange={setTab}
          label="Dashboard demo views"
          tabs={TABS.map(({ value, label, Panel }) => ({
            value,
            label,
            content: (
              <div className="grid gap-6">
                <div className="uc-between">
                  <h3>{label}</h3>
                  <Link href="/#door" className="underline">Shop door</Link>
                </div>
                <div className="max-h-[34rem] min-w-0 overflow-auto">
                  <Panel />
                </div>
              </div>
            ),
          }))}
        />
      </CardContent>
    </Card>
  );
}

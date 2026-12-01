"use client";

import { useEffect, useState } from "react";
import { readDoorOrders } from "@/components/site/door/orders";
import { OrdersTable } from "../cards";
import { orders, type Order } from "../mock-data";

export function OrdersTab() {
  const [extra, setExtra] = useState<Order[]>([]);

  useEffect(() => {
    const load = () => setExtra(readDoorOrders());
    load();
    window.addEventListener("uncharted-orders", load);
    return () => window.removeEventListener("uncharted-orders", load);
  }, []);

  return (
    <div className="flex flex-col gap-4 px-5 py-5">
      <p className="font-mono text-xs font-bold text-muted-foreground">
        Today <span className="text-foreground">{38 + extra.length} orders</span> ·{" "}
        <span className="text-main">{3 + extra.length} preparing</span>
      </p>
      <OrdersTable rows={[...extra, ...orders]} />
    </div>
  );
}

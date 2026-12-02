"use client";

import { useEffect, useState } from "react";
import { readDoorOrders } from "@/components/site/door/orders";
import { formatPickupDate } from "@/components/site/door/pickup-date";
import { OrdersTable } from "../cards";
import { orders, type Order } from "../mock-data";
import { StatusBadge } from "@/components/shared-kit/controls";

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
      <div className="uc-actions">
        <StatusBadge tone="muted">Today · {38 + extra.length} orders</StatusBadge>
        <StatusBadge tone="attention">{3 + extra.length} preparing</StatusBadge>
      </div>
      <OrdersTable rows={[...extra.map((order) => ({ ...order, pickup: formatPickupDate(order.pickup) })), ...orders]} />
    </div>
  );
}

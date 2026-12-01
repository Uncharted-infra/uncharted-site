import type { Order, OrderKind } from "@/components/site/landing/demo/mock-data";

const KEY = "uncharted.door-orders";

export function readDoorOrders(): Order[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Order[];
    if (!Array.isArray(parsed)) return [];
    return parsed.map((o) => ({ ...o, kind: o.kind ?? "Now" }));
  } catch {
    return [];
  }
}

export function saveDoorOrder(
  order: Omit<Order, "id" | "status"> & { kind: OrderKind },
): Order {
  const existing = readDoorOrders();
  const next: Order = {
    ...order,
    id: `#${1043 + existing.length}`,
    status: "Preparing",
  };
  localStorage.setItem(KEY, JSON.stringify([next, ...existing]));
  window.dispatchEvent(new Event("uncharted-orders"));
  return next;
}

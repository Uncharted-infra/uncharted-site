import {
  ChartColumn,
  FlaskConical,
  Package,
  ReceiptText,
  Store,
  type LucideIcon,
} from "lucide-react";
import { StatusBadge } from "@/components/shared-kit/controls";

export type ModuleId = "overview" | "orders" | "inventory" | "flavor-lab" | "storefront";

export const MODULES: Record<ModuleId, { name: string; icon: LucideIcon; href: string }> = {
  overview: { name: "Overview", icon: ChartColumn, href: "/product#overview" },
  orders: { name: "Orders", icon: ReceiptText, href: "/product#orders" },
  inventory: { name: "Inventory", icon: Package, href: "/product#inventory" },
  "flavor-lab": { name: "Flavor Lab", icon: FlaskConical, href: "/product#flavor-lab" },
  storefront: { name: "Storefront", icon: Store, href: "/product#orders" },
};

export function ModuleBadge({ id }: { id: ModuleId }) {
  const m = MODULES[id];
  return (
    <StatusBadge>
      <m.icon data-icon="inline-start" />
      {m.name}
    </StatusBadge>
  );
}

import {
  ChartColumn,
  FlaskConical,
  Package,
  ReceiptText,
  Store,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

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
    <Badge variant="neutral" className="gap-1 font-mono text-[11px] font-bold">
      <m.icon data-icon="inline-start" />
      {m.name}
    </Badge>
  );
}

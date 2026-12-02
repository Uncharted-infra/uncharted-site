import { ClipboardList, MessageSquare, ReceiptText, Store, type LucideIcon } from "lucide-react";
import { StatusBadge } from "@/components/shared-kit/controls";

export type ModuleId = "menu" | "orders" | "assistant" | "storefront";
export const MODULES: Record<ModuleId, { name: string; icon: LucideIcon; href: string }> = {
  menu: { name: "Menu", icon: ClipboardList, href: "/product#storefront" },
  orders: { name: "Orders", icon: ReceiptText, href: "/product#orders" },
  assistant: { name: "Shop assistant", icon: MessageSquare, href: "/product#agent" },
  storefront: { name: "Storefront", icon: Store, href: "/product#storefront" },
};

export function ModuleBadge({ id }: { id: ModuleId }) {
  const entry = MODULES[id];
  return <StatusBadge><entry.icon aria-hidden="true" size={14} />{entry.name}</StatusBadge>;
}

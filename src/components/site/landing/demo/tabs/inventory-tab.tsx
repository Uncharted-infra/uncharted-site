import { InventoryTable, SuggestionCard } from "../cards";

export function InventoryTab() {
  return (
    <div className="grid gap-4 p-2">
      <SuggestionCard />
      <InventoryTable />
    </div>
  );
}

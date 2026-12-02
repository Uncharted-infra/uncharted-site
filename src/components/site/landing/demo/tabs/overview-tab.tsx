import {
  ReorderCard,
  RevenueChartCard,
  StatCards,
  TopItemsCard,
} from "../cards";

export function OverviewTab() {
  return (
    <div className="grid gap-4 p-2">
      <StatCards />
      <RevenueChartCard />
      <div className="grid gap-4 sm:grid-cols-2">
        <TopItemsCard />
        <ReorderCard />
      </div>
    </div>
  );
}

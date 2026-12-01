import { useDemo } from "../demo-context";
import { SuggestedCombosCard, TrendingFlavorsCard } from "../cards";

export function FlavorsTab() {
  const { flavors } = useDemo();
  return (
    <div className="grid gap-4 p-2 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
      <TrendingFlavorsCard flavors={flavors} />
      <SuggestedCombosCard />
    </div>
  );
}

// Static marketing examples follow the map app's HARNESS.md response shape.
// They never call an API or represent a forecast for a real business.
export type MarketingAnswer = {
  ok: true;
  answerId: string;
  question: string;
  answer: string;
  analysis: {
    basis: string;
    confidence: "low" | "medium" | "high";
    dataUsed: { source: string; rows: Record<string, string | number | boolean | null>[] }[];
    chart: { kind: "bar" | "line"; title: string; xLabel: string; yLabel: string; points: { label: string; value: number }[] } | null;
  };
  shoppingList: null;
  smsText: null;
  analysisUrl: null;
  generatedAt: string;
};

export type MarketingExample = { id: string; label: string; shop: string; response: MarketingAnswer };

const examples: MarketingExample[] = [
  {
    id: "scoops", label: "Scoop shop", shop: "Little Scoop · fictional shop",
    response: {
      ok: true, answerId: "sample-monthly-scoops",
      question: "What ice cream will sell most this month?",
      answer: "Brown butter pecan looks like your next best seller: about 120 scoops, followed by peach cobbler at about 90. Start there, then adjust your batch as orders come in.",
      analysis: {
        basis: "Based on this fictional shop’s previous month of orders. Estimates, not guarantees; no live weather or sales data is connected.",
        confidence: "medium",
        dataUsed: [{ source: "Little Scoop · previous month’s orders", rows: [{ item: "Brown butter pecan", units: 109 }, { item: "Peach cobbler", units: 82 }] }],
        chart: { kind: "bar", title: "Sample monthly forecast", xLabel: "Flavor", yLabel: "Scoops", points: [{ label: "Brown butter pecan", value: 120 }, { label: "Peach cobbler", value: 90 }] },
      },
      shoppingList: null, smsText: null, analysisUrl: null, generatedAt: "2026-06-01T12:00:00Z",
    },
  },
  {
    id: "bakes", label: "Instagram baker", shop: "Whisk & Post · fictional shop",
    response: {
      ok: true, answerId: "sample-baker-drop",
      question: "What should I bake for my next drop?",
      answer: "Try a small pistachio cookie drop. It’s already on your menu and appeared in two recent orders. There isn’t enough history yet to predict how many will sell.",
      analysis: {
        basis: "A suggestion from the fictional menu and six cookies across two sample orders. Too little history for a unit forecast or a shopping list.",
        confidence: "low",
        dataUsed: [{ source: "Whisk & Post · menu and recent orders", rows: [{ item: "Pistachio cookie", orderCount: 2, units: 6 }] }],
        chart: null,
      },
      shoppingList: null, smsText: null, analysisUrl: null, generatedAt: "2026-06-01T12:00:00Z",
    },
  },
];

export function getMarketingExamples(): MarketingExample[] {
  return examples;
}

export const sellerStories = [
  { id: "scoop-shops", label: "For the independent scoop shop", title: "More scooping. Less second-guessing.", body: "Put your menu online, keep pickups in order, and ask what to churn next using your own shop’s sales.", kind: "shop" as const },
  { id: "instagram-bakers", label: "For the Instagram baker", title: "Your next drop, minus the DM pile-up.", body: "One link in your bio for your menu, orders, and pickup details. Keep the baking personal, not the paperwork.", kind: "baker" as const },
];

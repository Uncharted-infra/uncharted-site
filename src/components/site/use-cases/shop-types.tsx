"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { MODULES, ModuleBadge, type ModuleId } from "./modules";

type ShopType = {
  id: string;
  label: string;
  title: string;
  body: string;
  helps: { module: ModuleId; text: string }[];
  day: { time: string; text: string; module: ModuleId }[];
  stage: string;
};

const SHOP_TYPES: ShopType[] = [
  {
    id: "bakeries",
    label: "Bakeries",
    title: "Bake to demand, not to guess",
    body: "Early mornings, fixed batches, and a case that should be empty by close — not by ten.",
    helps: [
      { module: "overview", text: "See what sold out and when, so tomorrow's bake list writes itself." },
      { module: "orders", text: "Pre-orders and walk-up pickups land in one queue, sorted by pickup time." },
      { module: "inventory", text: "Flour, butter, and eggs count down with every sale. Reorder before the weekend." },
    ],
    day: [
      { time: "5:30", text: "Bake list ready, based on last week's sell-outs", module: "overview" },
      { time: "8:00", text: "First pickups lined up by time", module: "orders" },
      { time: "12:00", text: "Butter running low — reorder suggested before Saturday", module: "inventory" },
      { time: "4:00", text: "Croissants sold out by 11. Bake a dozen more tomorrow.", module: "overview" },
    ],
    stage: "bg-blue",
  },
  {
    id: "scoop-shops",
    label: "Scoop shops",
    title: "Know which flavor to churn next",
    body: "A rotating case, a long summer rush, and a freezer that's never quite big enough.",
    helps: [
      { module: "flavor-lab", text: "See which flavors are climbing across the network before you commit a batch." },
      { module: "inventory", text: "Track bases, mix-ins, and cones so the pistachio paste never runs dry." },
      { module: "overview", text: "Spot your hot hours and best sellers as the season shifts." },
    ],
    day: [
      { time: "11:00", text: "Pistachio is up 37% across the network", module: "flavor-lab" },
      { time: "2:00", text: "Waffle cones low — order before the weekend", module: "inventory" },
      { time: "7:00", text: "Evening rush: pickups queued by time", module: "orders" },
      { time: "10:00", text: "Brown butter was this week's top scoop", module: "overview" },
    ],
    stage: "bg-main",
  },
  {
    id: "candy-makers",
    label: "Candy makers",
    title: "Keep every jar stocked",
    body: "Hundreds of small items, holiday spikes, and packaging that matters as much as the candy.",
    helps: [
      { module: "inventory", text: "Ingredients and packaging tracked per sale, with alerts before you run out." },
      { module: "storefront", text: "Take gift-box and pickup orders online without building a website." },
      { module: "overview", text: "See which treats move around the holidays and which sit on the shelf." },
    ],
    day: [
      { time: "9:00", text: "Gift boxes running low ahead of the holiday weekend", module: "inventory" },
      { time: "11:30", text: "Six gift-box orders in from your storefront", module: "storefront" },
      { time: "3:00", text: "Pickups for the afternoon, in order", module: "orders" },
      { time: "6:00", text: "Sea salt caramels outsold everything this week", module: "overview" },
    ],
    stage: "bg-sand-deep",
  },
  {
    id: "patisseries",
    label: "Patisseries",
    title: "Small batches, zero guesswork",
    body: "Labor-heavy pastries where every unsold tart is margin in the bin.",
    helps: [
      { module: "overview", text: "Best sellers by day of week, so you make the right number of each piece." },
      { module: "orders", text: "Celebration pre-orders sorted by pickup date, not buried in your inbox." },
      { module: "flavor-lab", text: "Seasonal flavor ideas from what's climbing across the network." },
    ],
    day: [
      { time: "6:00", text: "Saturday plan: 18 tarts, 12 éclairs, 2 entremets", module: "overview" },
      { time: "10:00", text: "Celebration cake pre-order for Friday pickup", module: "orders" },
      { time: "1:00", text: "Miso caramel is climbing — worth a weekend special", module: "flavor-lab" },
      { time: "5:00", text: "Vanilla bean low — reorder suggested", module: "inventory" },
    ],
    stage: "bg-blue",
  },
  {
    id: "cake-studios",
    label: "Cake studios",
    title: "Every custom order, on time",
    body: "Custom work booked weeks out, each with its own pickup date and its own boxes.",
    helps: [
      { module: "orders", text: "Custom orders with pickup dates in one queue — nothing lives on sticky notes." },
      { module: "inventory", text: "Cake boards, boxes, and fondant tracked so a big weekend doesn't catch you short." },
      { module: "overview", text: "Revenue by week to see your busy seasons coming." },
    ],
    day: [
      { time: "9:00", text: "Three pickups today, two tomorrow", module: "orders" },
      { time: "11:00", text: "Cake boxes (6 in.) — about 3 days left", module: "inventory" },
      { time: "2:00", text: "New birthday order for next Saturday", module: "storefront" },
      { time: "5:00", text: "Best month for custom cakes so far", module: "overview" },
    ],
    stage: "bg-main",
  },
];

export function ShopTypes() {
  return (
    <Tabs defaultValue={SHOP_TYPES[0].id}>
      <TabsList className="h-auto flex-wrap justify-start gap-1">
        {SHOP_TYPES.map((s) => (
          <TabsTrigger key={s.id} value={s.id} className="px-3 py-1.5 font-bold">
            {s.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {SHOP_TYPES.map((s) => (
        <TabsContent key={s.id} value={s.id} className="mt-8">
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div>
              <h3 className="font-display text-4xl leading-[1.0] font-extrabold tracking-tight text-balance sm:text-5xl">
                {s.title}
              </h3>
              <p className="mt-4 max-w-md text-base leading-relaxed font-medium text-muted-foreground text-pretty">
                {s.body}
              </p>
              <ul className="mt-8 flex flex-col gap-5">
                {s.helps.map((h) => (
                  <li key={h.module} className="flex flex-col items-start gap-2">
                    <ModuleBadge id={h.module} />
                    <p className="font-medium">{h.text}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div
              className={cn(
                "rounded-base border-2 border-border p-6 shadow-[8px_8px_0_0_var(--border)] sm:p-10",
                s.stage
              )}
            >
              <div className="overflow-hidden rounded-base border-2 border-border bg-secondary-background shadow-shadow">
                <p className="border-b-2 border-border px-4 py-3 font-mono text-[11px] font-bold tracking-wide uppercase">
                  A day at the counter
                </p>
                <ol>
                  {s.day.map((d) => {
                    const Icon = MODULES[d.module].icon;
                    return (
                      <li
                        key={d.time}
                        className="flex items-start gap-4 border-b-2 border-border px-4 py-4 last:border-b-0"
                      >
                        <span className="w-12 shrink-0 font-mono text-sm font-bold">{d.time}</span>
                        <span className="flex-1 text-sm font-medium">{d.text}</span>
                        <Icon
                          className="mt-0.5 size-4 shrink-0"
                          strokeWidth={2.5}
                          aria-label={MODULES[d.module].name}
                        />
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}

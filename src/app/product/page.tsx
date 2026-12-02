import {
  BellRing,
  ChartColumn,
  Clock,
  FlaskConical,
  Package,
  ReceiptText,
  Repeat,
  ShieldCheck,
  Store,
  TrendingUp,
  Users,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { FeatureRow } from "@/components/site/feature-row";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { CompactCta } from "@/components/site/landing/compact-cta";
import {
  InventoryTable,
  OrdersTable,
  RevenueChartCard,
  StatCards,
  SuggestedCombosCard,
  SuggestionCard,
  TopItemsCard,
  TrendingFlavorsCard,
} from "@/components/site/landing/demo/cards";
import { inventory, orders } from "@/components/site/landing/demo/mock-data";
import { Card, CardContent } from "@/components/shared-kit/controls";
import { buttonVariants } from "@/components/ui/button";
import { data } from "@/lib/data";

export const metadata: Metadata = {
  title: "Product",
  description:
    "Storefront, orders, inventory, and flavor trends for independent sweet shops — in one dashboard.",
};

const MODULES = [
  { href: "#overview", icon: ChartColumn, name: "Overview", line: "Revenue, orders, best sellers" },
  { href: "#orders", icon: ReceiptText, name: "Orders", line: "Every pickup, in order" },
  { href: "#inventory", icon: Package, name: "Inventory", line: "Stock that counts itself" },
  { href: "#flavor-lab", icon: FlaskConical, name: "Flavor Lab", line: "What's climbing next" },
];

const STEPS = [
  { n: "01", title: "Sign up", body: "Tell us your hours and pickup details." },
  { n: "02", title: "Add your menu", body: "Your storefront goes live with your menu, hours, and pickup info." },
  { n: "03", title: "Watch it chart", body: "Orders, inventory, and trends fill in as you sell." },
];

export default async function ProductPage() {
  const flavors = await data.getFlavorTrends(6);
  return (
    <div className="flex flex-col">
      <PageHeader
        eyebrow="Product"
        title="Everything your shop runs on"
        body="Storefront, orders, inventory, and flavor trends — built to work together, so every sale teaches you something."
      />

      <div className="mx-auto mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {MODULES.map((m, i) => (
          <Reveal key={m.href} delay={i * 80} className="h-full">
            <a href={m.href} className="block h-full">
              <Card className="h-full">
                <CardContent>
                  <m.icon className="size-6" strokeWidth={2.5} />
                  <h3 className="mt-4 underline">{m.name}</h3>
                  <p className="mt-1 text-sm font-base">{m.line}</p>
                </CardContent>
              </Card>
            </a>
          </Reveal>
        ))}
      </div>

      <div className="mx-auto w-full">
        <FeatureRow
          id="overview"
          chips={[
            { icon: ChartColumn, label: "Revenue" },
            { icon: TrendingUp, label: "Best sellers" },
          ]}
          title="See the whole week at a glance"
          body="Revenue, orders, average ticket, and best sellers on one screen — so you know what to bake more of before the weekend."
        >
          <div className="flex flex-col gap-4">
            <StatCards />
            <div className="grid gap-4 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
              <RevenueChartCard />
              <TopItemsCard />
            </div>
          </div>
        </FeatureRow>

        <FeatureRow
          id="orders"
          reverse
          chips={[
            { icon: Store, label: "Storefront" },
            { icon: ReceiptText, label: "Orders" },
            { icon: Clock, label: "Pickup times" },
          ]}
          title="Every order, in pickup order"
          body="Customers order from your storefront and pick up at your counter. See what's ready, what's in the oven, and who's coming next."
        >
          <OrdersTable rows={orders.slice(0, 6)} />
        </FeatureRow>

        <FeatureRow
          id="inventory"
          chips={[
            { icon: Package, label: "Inventory" },
            { icon: Repeat, label: "Reorders" },
            { icon: BellRing, label: "Alerts" },
          ]}
          title="Stock that counts itself"
          body="Every sale decrements the ingredients behind it. Uncharted watches how fast you use each one and tells you what to reorder, and when."
        >
          <div className="flex flex-col gap-4">
            <SuggestionCard />
            <InventoryTable rows={inventory.slice(0, 5)} />
          </div>
        </FeatureRow>

        <FeatureRow
          id="flavor-lab"
          reverse
          chips={[
            { icon: FlaskConical, label: "Flavor trends" },
            { icon: Users, label: "Network" },
            { icon: ShieldCheck, label: "Private" },
          ]}
          title="Know what's next before it's obvious"
          body="Anonymous, aggregated demand across every shop on Uncharted. Your numbers stay yours — no shop ever sees another shop's sales."
        >
          <div className="grid gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
            <TrendingFlavorsCard flavors={flavors} />
            <SuggestedCombosCard />
          </div>
        </FeatureRow>
      </div>

      <section className="mx-auto w-full py-16 sm:py-24">
        <Reveal>
          <h2>
            Live in about ten minutes
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 100} className="h-full">
              <Card className="h-full">
                <CardContent>
                  <span className="uc-eyebrow">{s.n}</span>
                  <h3 className="mt-4">{s.title}</h3>
                  <p className="mt-2 font-base">{s.body}</p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
        <Reveal delay={200}>
          <Link href="/use-cases" className={buttonVariants({ variant: "neutral", size: "lg", className: "mt-10" })}>
            See it for your shop
          </Link>
        </Reveal>
      </section>

      <div className="h-8 sm:h-12" />
      <CompactCta />
    </div>
  );
}

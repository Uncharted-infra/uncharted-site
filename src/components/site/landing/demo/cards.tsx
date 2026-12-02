import {
  Alert,
  Card,
  CardContent,
  CardHeader,
  EmptyState,
  MetricCard,
  Progress,
  StatusBadge,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/shared-kit/controls";
import type { FlavorTrend } from "@/lib/data";
import {
  inventory,
  orders,
  reorderSoon,
  revenueByDay,
  statCards,
  suggestedCombos,
  topItems,
  type InventoryRow,
  type Order,
} from "./mock-data";

export function StatCards({ compact = false }: { compact?: boolean }) {
  const items = compact ? statCards.slice(0, 2) : statCards;
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {items.map(({ label, value, delta, numeric }) => numeric ? (
        <MetricCard key={label} label={label} value={value} detail={`This week · ${delta} vs. last week`} />
      ) : (
        <Card key={label}>
          <CardHeader><p className="uc-eyebrow">{label}</p></CardHeader>
          <CardContent><p>{value}</p></CardContent>
        </Card>
      ))}
    </div>
  );
}

export function RevenueChartCard() {
  return (
    <Card>
      <CardHeader>
        <h3>Revenue by day</h3>
        <p className="uc-help">Fictional activity as a percentage of the demo chart scale.</p>
      </CardHeader>
      <CardContent className="grid gap-3">
        {revenueByDay.map(({ day, value }) => <Progress key={day} label={day} value={value} />)}
      </CardContent>
    </Card>
  );
}

export function TopItemsCard() {
  return (
    <Card className="min-w-0">
      <CardHeader><h3>Top items</h3></CardHeader>
      <CardContent>
        <Table>
          <TableCaption>Sample top items · USD</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead scope="col">Item</TableHead>
              <TableHead className="text-right" scope="col">Units</TableHead>
              <TableHead className="text-right" scope="col">Revenue</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {topItems.map(({ item, units, revenue }) => (
              <TableRow key={item}>
                <TableCell>{item}</TableCell>
                <TableCell className="uc-mono text-right tabular-nums">{units}</TableCell>
                <TableCell className="uc-mono text-right tabular-nums">{revenue}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

export function ReorderCard() {
  return (
    <Card>
      <CardHeader><h3>Reorder soon</h3></CardHeader>
      <CardContent>
        <ul className="grid gap-3">
          {reorderSoon.map(({ item, left }, index) => (
            <li key={item} className="uc-between">
              <span>{item}</span>
              <StatusBadge tone={index === 0 ? "attention" : "neutral"}>{left}</StatusBadge>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

export function SuggestionCard() {
  return (
    <Alert title="Sample reorder suggestion">
      At this pace, pistachio paste will run out in about two days.
    </Alert>
  );
}

export function InventoryTable({ rows = inventory }: { rows?: InventoryRow[] }) {
  return (
    <Card className="min-w-0">
      <CardContent>
        <Table>
          <TableCaption>Sample inventory</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead scope="col">Ingredient</TableHead>
              <TableHead className="text-right" scope="col">On hand</TableHead>
              <TableHead className="text-right" scope="col">Weekly use</TableHead>
              <TableHead className="text-right" scope="col">Days left</TableHead>
              <TableHead scope="col">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map(({ name, onHand, weeklyUsage, daysLeft }) => (
              <TableRow key={name}>
                <TableCell>{name}</TableCell>
                <TableCell className="uc-mono text-right tabular-nums">{onHand}</TableCell>
                <TableCell className="uc-mono text-right tabular-nums">{weeklyUsage}</TableCell>
                <TableCell className="uc-mono text-right tabular-nums">{daysLeft}</TableCell>
                <TableCell>{daysLeft <= 3 && <StatusBadge tone="attention">Reorder</StatusBadge>}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

const ORDER_TONES = { Ready: "info", Preparing: "attention", "Picked up": "muted" } as const;

export function OrdersTable({ rows = orders }: { rows?: Order[] }) {
  return (
    <Card className="min-w-0">
      <CardContent>
        <Table>
          <TableCaption>Sample orders</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead scope="col">Order</TableHead>
              <TableHead scope="col">Customer</TableHead>
              <TableHead scope="col">Type</TableHead>
              <TableHead scope="col">Items</TableHead>
              <TableHead scope="col">Pickup</TableHead>
              <TableHead scope="col">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map(({ id, customer, kind, items, pickup, status }) => (
              <TableRow key={id}>
                <TableCell className="uc-mono">{id}</TableCell>
                <TableCell>{customer}</TableCell>
                <TableCell>{kind}</TableCell>
                <TableCell>{items}</TableCell>
                <TableCell>{pickup}</TableCell>
                <TableCell><StatusBadge tone={ORDER_TONES[status]}>{status}</StatusBadge></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

export function SuggestedCombosCard() {
  return (
    <Card>
      <CardHeader><h3>Suggested combinations</h3></CardHeader>
      <CardContent>
        <ul className="grid gap-4">
          {suggestedCombos.map(({ name, note }) => (
            <li key={name}>
              <strong>{name}</strong>
              <p className="uc-help">{note}</p>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

export function TrendingFlavorsCard({ flavors }: { flavors: FlavorTrend[] }) {
  return (
    <Card className="min-w-0">
      <CardHeader><h3>Trending across the network</h3></CardHeader>
      <CardContent>
        {flavors.length === 0 ? (
          <EmptyState title="No trends to show">There is no flavor activity in the sample data.</EmptyState>
        ) : (
          <Table>
            <TableCaption>Sample flavor trends · last week</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead scope="col">Flavor</TableHead>
                <TableHead className="text-right" scope="col">Units</TableHead>
                <TableHead className="text-right" scope="col">Weekly change</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {flavors.map(({ tag, unitsLastWeek, wowPct }) => (
                <TableRow key={tag}>
                  <TableCell>{tag}</TableCell>
                  <TableCell className="uc-mono text-right tabular-nums">{unitsLastWeek}</TableCell>
                  <TableCell className="text-right">
                    <StatusBadge tone={wowPct >= 0 ? "info" : "attention"}>{wowPct > 0 ? "+" : ""}{wowPct}%</StatusBadge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}

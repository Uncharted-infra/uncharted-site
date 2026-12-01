"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { OrderKind } from "@/components/site/landing/demo/mock-data";
import { saveDoorOrder } from "./orders";

type Item = { id: string; name: string; priceCents: number; description: string };
type Kind = "now" | "preorder" | "custom";

const KINDS: { id: Kind; label: OrderKind; hint: string }[] = [
  { id: "now", label: "Now", hint: "Pickup today" },
  { id: "preorder", label: "Preorder", hint: "Pick a day" },
  { id: "custom", label: "Custom", hint: "A note and a date" },
];

const DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;
const DAY_LABEL: Record<(typeof DAYS)[number], string> = {
  mon: "Mon",
  tue: "Tue",
  wed: "Wed",
  thu: "Thu",
  fri: "Fri",
  sat: "Sat",
  sun: "Sun",
};

function money(cents: number) {
  return `$${(cents / 100).toFixed(2)}`;
}

function pickupLabel(kind: Kind, day: string) {
  if (kind === "now" || !day) return "Today";
  const [y, m, d] = day.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export function Door({
  name,
  hours,
  menu,
  onPlaced,
}: {
  name: string;
  hours: Record<string, string>;
  menu: Item[];
  onPlaced?: () => void;
}) {
  const [kind, setKind] = useState<Kind>("now");
  const [placed, setPlaced] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const customer = String(form.get("customer") ?? "").trim();
    const itemId = String(form.get("item") ?? "");
    const note = String(form.get("note") ?? "").trim();
    const day = String(form.get("day") ?? "");
    const item = menu.find((m) => m.id === itemId);
    if (!customer || !item) return;
    if (kind === "custom" && !note) return;
    if (kind !== "now" && !day) return;

    const kindLabel = KINDS.find((k) => k.id === kind)?.label ?? "Now";
    const saved = saveDoorOrder({
      customer,
      items: note ? `${item.name} · ${note}` : item.name,
      pickup: pickupLabel(kind, day),
      kind: kindLabel,
    });
    setPlaced(saved.id);
    onPlaced?.();
  }

  if (placed) {
    return (
      <div className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8">
        <p className="font-mono text-xs font-bold tracking-wide uppercase">On the counter</p>
        <h1 className="mt-3 font-display text-5xl font-extrabold tracking-tight">
          Order {placed}
        </h1>
        <p className="mt-4 max-w-md text-lg font-medium text-muted-foreground">
          {name} has it. Status is preparing.
        </p>
        {onPlaced ? (
          <Button
            type="button"
            className="mt-8"
            onClick={() => document.getElementById("demo")?.scrollIntoView({ block: "start" })}
          >
            See it in Orders
          </Button>
        ) : (
          <Button render={<a href="/?orders=1#demo" />} className="mt-8">
            See it in Orders
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto grid w-full max-w-5xl gap-12 px-5 py-12 sm:px-8 lg:grid-cols-[1fr_1fr] lg:py-16">
      <div>
        <p className="font-mono text-xs font-bold tracking-wide uppercase">The shop door</p>
        <h1 className="mt-3 font-display text-5xl font-extrabold tracking-tight">{name}</h1>
        <p className="mt-4 max-w-sm text-base font-medium text-muted-foreground">
          Place an order here. It shows up in the dashboard above.
        </p>
        <ul className="mt-8 flex flex-col gap-1">
          {DAYS.map((day) => (
            <li key={day} className="flex justify-between gap-6 font-medium">
              <span>{DAY_LABEL[day]}</span>
              <span className="font-mono text-sm font-bold">{hours[day] ?? "Closed"}</span>
            </li>
          ))}
        </ul>
        <ul className="mt-10 flex flex-col gap-4">
          {menu.map((item) => (
            <li key={item.id} className="border-t-2 border-border pt-4">
              <div className="flex items-baseline justify-between gap-4">
                <p className="font-display text-xl font-extrabold">{item.name}</p>
                <p className="font-mono text-sm font-bold">{money(item.priceCents)}</p>
              </div>
              <p className="mt-1 text-sm font-medium text-muted-foreground">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>

      <form onSubmit={onSubmit} className="flex flex-col gap-5 border-2 border-border bg-secondary-background p-5 shadow-shadow">
        <fieldset className="flex flex-col gap-2">
          <legend className="font-mono text-xs font-bold tracking-wide uppercase">Order type</legend>
          <div className="grid grid-cols-3 gap-2">
            {KINDS.map((k) => (
              <button
                key={k.id}
                type="button"
                onClick={() => setKind(k.id)}
                className={
                  kind === k.id
                    ? "border-2 border-border bg-main px-2 py-3 text-main-foreground"
                    : "border-2 border-border bg-background px-2 py-3"
                }
              >
                <span className="block font-display text-lg font-extrabold">{k.label}</span>
                <span className="mt-1 block font-mono text-[11px] font-bold">{k.hint}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <label className="flex flex-col gap-2 font-mono text-xs font-bold tracking-wide uppercase">
          Your name
          <input
            name="customer"
            required
            autoComplete="name"
            className="h-11 rounded-base border-2 border-border bg-background px-3 font-sans text-base font-medium"
          />
        </label>

        <label className="flex flex-col gap-2 font-mono text-xs font-bold tracking-wide uppercase">
          Item
          <select
            name="item"
            required
            defaultValue={menu[0]?.id}
            className="h-11 rounded-base border-2 border-border bg-background px-3 font-sans text-base font-medium"
          >
            {menu.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </label>

        {kind !== "now" ? (
          <label className="flex flex-col gap-2 font-mono text-xs font-bold tracking-wide uppercase">
            Pickup day
            <input
              name="day"
              type="date"
              required
              className="h-11 rounded-base border-2 border-border bg-background px-3 font-sans text-base font-medium"
            />
          </label>
        ) : null}

        <label className="flex flex-col gap-2 font-mono text-xs font-bold tracking-wide uppercase">
          Note{kind === "custom" ? "" : " (optional)"}
          <textarea
            name="note"
            required={kind === "custom"}
            rows={3}
            placeholder={kind === "custom" ? "Inscription, size, flavor" : ""}
            className="rounded-base border-2 border-border bg-background px-3 py-2 font-sans text-base font-medium"
          />
        </label>

        <Button type="submit">Place order</Button>
      </form>
    </div>
  );
}

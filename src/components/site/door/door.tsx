"use client";

import { useState } from "react";
import { CircleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Price } from "@/components/ui/price";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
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
  onPlaced: () => void;
}) {
  const [kind, setKind] = useState<Kind>("now");
  const [placed, setPlaced] = useState<string | null>(null);
  const [error, setError] = useState<{ field: string; message: string } | null>(null);
  const [saveError, setSaveError] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formElement = e.currentTarget;
    const form = new FormData(formElement);
    const customer = String(form.get("customer") ?? "").trim();
    const itemId = String(form.get("item") ?? "");
    const note = String(form.get("note") ?? "").trim();
    const day = String(form.get("day") ?? "");
    const item = menu.find((m) => m.id === itemId);
    function reject(field: string, message: string) {
      setError({ field, message });
      const control = formElement.elements.namedItem(field);
      if (control instanceof HTMLElement) control.focus();
    }
    if (!customer) return reject("customer", "Enter a sample name.");
    if (!item) return reject("item", "Select an item.");
    if (kind !== "now" && !day) return reject("day", "Select a pickup day.");
    if (kind === "custom" && !note) return reject("note", "Enter details for the custom order.");

    const kindLabel = KINDS.find((k) => k.id === kind)?.label ?? "Now";
    let saved: ReturnType<typeof saveDoorOrder>;
    try {
      saved = saveDoorOrder({
        customer,
        items: note ? `${item.name} · ${note}` : item.name,
        pickup: pickupLabel(kind, day),
        kind: kindLabel,
      });
    } catch {
      setSaveError(true);
      return;
    }
    setPlaced(saved.id);
    onPlaced();
  }

  function errorProps(field: string) {
    return error?.field === field
      ? { "aria-invalid": true, "aria-describedby": `door-${field}-error` }
      : {};
  }

  function fieldError(field: string) {
    if (error?.field !== field) return null;
    return (
      <span id={`door-${field}-error`} role="alert" className="flex items-center gap-2 text-sm font-bold">
        <CircleAlert aria-hidden="true" className="size-4 shrink-0" />
        {error.message}
      </span>
    );
  }

  if (placed) {
    return (
      <div className="site-gutter mx-auto max-w-3xl py-16">
        <p className="font-mono text-xs font-bold tracking-wide uppercase">Demo: on the counter</p>
        <h2 className="mt-3 font-display text-page-title font-heading tracking-tight md:text-section">
          Order {placed}
        </h2>
        <p role="status" className="mt-4 max-w-prose text-base">
          Your sample order is preparing in the demo. Nothing was sent to a real shop.
        </p>
        <Button
          type="button"
          className="mt-8"
          onClick={() => document.getElementById("demo")?.scrollIntoView({ block: "start" })}
        >
          See it in Orders
        </Button>
      </div>
    );
  }

  return (
    <div className="site-gutter mx-auto grid max-w-6xl gap-12 py-12 lg:grid-cols-2 lg:py-16">
      <div>
        <p className="font-mono text-xs font-bold tracking-wide uppercase">Shop door demo</p>
        <h2 className="mt-3 font-display text-page-title font-heading tracking-tight md:text-section">{name}</h2>
        <p className="mt-4 max-w-prose text-base">
          Try a sample order from this fictional shop. It appears only in the demo dashboard on this device.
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
                <p className="font-display text-panel-sm font-heading">{item.name}</p>
                <Price cents={item.priceCents} className="shrink-0 text-right" />
              </div>
              <p className="mt-1 text-sm font-medium text-muted-foreground">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>

      <form
        noValidate
        onSubmit={onSubmit}
        onChange={(event) => {
          const { target } = event;
          if (
            (target instanceof HTMLInputElement || target instanceof HTMLSelectElement || target instanceof HTMLTextAreaElement) &&
            error?.field === target.name
          ) {
            setError(null);
          }
        }}
        className="flex w-full min-w-0 max-w-[40rem] flex-col gap-6 rounded-base border-2 border-border bg-secondary-background p-4 shadow-shadow sm:p-6"
      >
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-sm font-bold">Order type (required)</legend>
          <div className="grid gap-2 sm:grid-cols-3">
            {KINDS.map((k) => (
              <label
                key={k.id}
                className={cn(
                  "flex min-h-touch-target cursor-pointer items-center gap-2 rounded-base border-2 border-border px-2 py-2",
                  kind === k.id ? "bg-accent text-accent-foreground" : "bg-secondary-background"
                )}
              >
                <input
                  type="radio"
                  name="kind"
                  value={k.id}
                  checked={kind === k.id}
                  required
                  onChange={() => { setKind(k.id); setError(null); }}
                  className="size-4 shrink-0 accent-foreground"
                />
                <span>
                  <span className="block text-sm font-bold">{k.label}</span>
                  <span className="block text-xs">{k.hint}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-2">
          <label htmlFor="door-customer" className="text-sm font-bold">Sample name (required)</label>
          <Input
            id="door-customer"
            name="customer"
            required
            autoComplete="off"
            {...errorProps("customer")}
          />
          {fieldError("customer")}
        </div>

        <div className="grid gap-2">
          <label htmlFor="door-item" className="text-sm font-bold">Item (required)</label>
          <select
            id="door-item"
            name="item"
            required
            defaultValue={menu[0]?.id}
            className="kit-field h-touch-target w-full md:h-10 [@media(pointer:coarse)]:h-touch-target"
            {...errorProps("item")}
          >
            {menu.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
          {fieldError("item")}
        </div>

        {kind !== "now" ? (
          <div className="grid gap-2">
            <label htmlFor="door-day" className="text-sm font-bold">Pickup day (required)</label>
            <Input
              id="door-day"
              name="day"
              type="date"
              required
              {...errorProps("day")}
            />
            {fieldError("day")}
          </div>
        ) : null}

        <div className="grid gap-2">
          <label htmlFor="door-note" className="text-sm font-bold">Note {kind === "custom" ? "(required)" : "(optional)"}</label>
          <Textarea
            id="door-note"
            name="note"
            required={kind === "custom"}
            rows={3}
            placeholder={kind === "custom" ? "Inscription, size, flavor" : ""}
            {...errorProps("note")}
          />
          {fieldError("note")}
        </div>

        {saveError && (
          <p role="alert" className="flex items-start gap-2 text-sm font-bold">
            <CircleAlert aria-hidden="true" className="size-4 shrink-0" />
            Could not save this sample order. Allow local storage in your browser, then try again.
          </p>
        )}
        <Button type="submit">Place sample order</Button>
      </form>
    </div>
  );
}

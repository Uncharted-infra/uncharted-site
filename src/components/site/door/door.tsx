"use client";

import { useState } from "react";
import { Alert, Button, Card, CardContent, Field, Price, RadioGroup, Select, Separator, StatusBadge, Textarea, formatPrice } from "@/components/shared-kit/controls";
import type { OrderKind } from "@/components/site/landing/demo/mock-data";
import { saveDoorOrder } from "./orders";
import { localDate } from "./pickup-date";

type Item = { id: string; name: string; priceCents: number; description: string };
type Kind = "now" | "preorder" | "custom";

const KINDS: { id: Kind; label: OrderKind; hint: string }[] = [
  { id: "now", label: "Now", hint: "Pickup today" },
  { id: "preorder", label: "Preorder", hint: "Pick a day" },
  { id: "custom", label: "Custom", hint: "A note and a date" },
];

const KIND_OPTIONS = KINDS.map(({ id, label, hint }) => ({ id, text: label + " — " + hint }));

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
    if (kind !== "now") {
      if (!day) return reject("day", "Select a pickup day.");
      const pickup = formElement.elements.namedItem("day");
      if (pickup instanceof HTMLInputElement && pickup.valueAsNumber < Date.parse(localDate())) {
        return reject("day", "Choose today or a later pickup day.");
      }
    }
    if (kind === "custom" && !note) return reject("note", "Enter details for the custom order.");

    const kindLabel = KINDS.find((k) => k.id === kind)?.label ?? "Now";
    let saved: ReturnType<typeof saveDoorOrder>;
    try {
      saved = saveDoorOrder({
        customer,
        items: note ? `${item.name} · ${note}` : item.name,
        pickup: kind === "now" ? localDate() : day,
        kind: kindLabel,
      });
    } catch {
      setSaveError(true);
      return;
    }
    setPlaced(saved.id);
    onPlaced();
  }

  const fieldError = (field: string) => error?.field === field ? error.message : undefined;

  if (placed) {
    return (
      <div className="grid max-w-3xl justify-items-start gap-4 py-16">
        <StatusBadge tone="info">Demo: on the counter</StatusBadge>
        <h2>
          Order {placed}
        </h2>
        <p role="status" className="mt-4 max-w-prose text-base">
          Your sample order is preparing in the demo. Nothing was sent to a real shop.
        </p>
        <Button
          type="button"
          size="lg"
          onClick={() => document.getElementById("demo")?.scrollIntoView({ block: "start" })}
        >
          See it in Orders
        </Button>
      </div>
    );
  }

  return (
    <div className="grid items-start gap-12 py-12 lg:grid-cols-2 lg:py-16">
      <div>
        <StatusBadge tone="info">Shop door demo</StatusBadge>
        <h2 className="mt-3">{name}</h2>
        <p className="mt-4 max-w-prose text-base">
          Try a sample order from this fictional shop. It appears only in the demo dashboard on this device.
        </p>
        <ul className="mt-8 flex flex-col gap-1">
          {DAYS.map((day) => (
            <li key={day} className="flex justify-between gap-6 font-medium">
              <span>{DAY_LABEL[day]}</span>
              <span className="uc-mono">{hours[day] ?? "Closed"}</span>
            </li>
          ))}
        </ul>
        <ul className="mt-10 flex flex-col gap-4">
          {menu.map((item) => (
            <li key={item.id} className="grid gap-2">
              <Separator />
              <div className="uc-between">
                <h3>{item.name}</h3>
                <Price cents={item.priceCents} className="shrink-0 text-right" />
              </div>
              <p>{item.description}</p>
            </li>
          ))}
        </ul>
      </div>

      <Card>
        <CardContent>
          <form
            className="uc-stack"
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
          >
            <RadioGroup
              label="Order type (required)"
              options={KIND_OPTIONS.map(({ text }) => text)}
              value={KIND_OPTIONS.find(({ id }) => id === kind)?.text ?? KIND_OPTIONS[0].text}
              onValueChange={(value) => {
                const selected = KIND_OPTIONS.find(({ text }) => text === value);
                if (selected) {
                  setKind(selected.id);
                  setError(null);
                }
              }}
            />
            <Field label="Sample name (required)" name="customer" required autoComplete="off" error={fieldError("customer")} />
            <div className="uc-stack">
              <Select
                label="Menu item (required)"
                name="item"
                required
                defaultValue=""
                aria-invalid={!!fieldError("item") || undefined}
                aria-describedby={fieldError("item") ? "door-item-error" : undefined}
                options={[
                  { value: "", label: "Select an item" },
                  ...menu.map(({ id, name, priceCents }) => ({ value: id, label: `${name} · ${formatPrice(priceCents)}` })),
                ]}
              />
              {fieldError("item") && (
                <div id="door-item-error">
                  <Alert title="Menu selection required" tone="attention" urgent>{fieldError("item")}</Alert>
                </div>
              )}
            </div>
            {kind !== "now" && <Field label="Pickup day (required)" name="day" type="date" min={localDate()} required error={fieldError("day")} />}
            <Textarea
              label={kind === "custom" ? "Note (required)" : "Note (optional)"}
              name="note"
              required={kind === "custom"}
              rows={3}
              help={kind === "custom" ? "Include the inscription, size, or flavor." : undefined}
              error={fieldError("note")}
            />
            {saveError && (
              <Alert title="Could not save this sample order" tone="attention" urgent>
                Allow local storage in your browser, then try again.
              </Alert>
            )}
            <Button size="lg" type="submit">Place sample order</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

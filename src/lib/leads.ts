import type { LeadPreviewValues } from "./data/lead-preview";
import { mapOrigin } from "./map-origin.mjs";

export type LeadResult =
  | { status: "success" }
  | { status: "already" }
  | { status: "rate_limited"; retryAfterSeconds?: number }
  | { status: "error" };

function retryAfterSeconds(header: string | null): number | undefined {
  if (!header) return;
  if (/^\d+$/.test(header)) {
    const seconds = Number(header);
    return Number.isSafeInteger(seconds) ? seconds : undefined;
  }
  const date = Date.parse(header);
  return Number.isFinite(date) ? Math.max(0, Math.ceil((date - Date.now()) / 1000)) : undefined;
}

export async function submitLead(input: LeadPreviewValues): Promise<LeadResult> {
  try {
    const response = await fetch(`${mapOrigin}/api/leads`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    if (response.ok) return { status: "success" };
    if (response.status === 409) return { status: "already" };
    if (response.status === 429) {
      const seconds = retryAfterSeconds(response.headers.get("Retry-After"));
      return seconds === undefined ? { status: "rate_limited" } : { status: "rate_limited", retryAfterSeconds: seconds };
    }
    return { status: "error" };
  } catch {
    return { status: "error" };
  }
}

import type { LeadPreviewValues } from "./data/lead-preview";

export type LeadResult =
  | { status: "success" }
  | { status: "rate_limited"; retryAfterSeconds?: number }
  | { status: "error" };

export function getTurnstileSiteKey() {
  return process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() ?? "";
}

function retryAfterSeconds(header: string | null): number | undefined {
  if (!header || !/^\d+$/.test(header)) return;
  const seconds = Number(header);
  return Number.isSafeInteger(seconds) ? seconds : undefined;
}

export async function submitLead(input: LeadPreviewValues, turnstileToken = ""): Promise<LeadResult> {
  try {
    const requiresTurnstile = Boolean(getTurnstileSiteKey());
    if (requiresTurnstile && !turnstileToken) return { status: "error" };
    const origin = process.env.NEXT_PUBLIC_MAP_LEADS_ORIGIN;
    if (!origin) return { status: "error" };
    const url = new URL("/api/leads", origin);
    if ((url.protocol !== "https:" && url.protocol !== "http:") || url.hostname.replace(/\.$/, "") === "map.uncharted.sh") {
      return { status: "error" };
    }

    const { name, email, shopName, segment, website, instagramHandle, city, contactUrl } = input;
    const response = await fetch(url.href, {
      method: "POST",
      redirect: "error",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        email: email.trim().toLowerCase(),
        shopName,
        segment,
        website: website?.trim() || undefined,
        instagramHandle: instagramHandle?.trim() || undefined,
        city: city?.trim() || undefined,
        turnstileToken: requiresTurnstile ? turnstileToken : "",
        contactUrl: contactUrl?.trim() || undefined,
      }),
    });
    if (response.status === 200 && (await response.json())?.ok === true) return { status: "success" };
    if (response.status === 429) {
      const seconds = retryAfterSeconds(response.headers.get("Retry-After"));
      return seconds === undefined ? { status: "rate_limited" } : { status: "rate_limited", retryAfterSeconds: seconds };
    }
    return { status: "error" };
  } catch {
    return { status: "error" };
  }
}

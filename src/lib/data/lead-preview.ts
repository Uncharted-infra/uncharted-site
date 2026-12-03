import { z } from "zod";

export const leadSegments = [
  { value: "", label: "Choose a type" },
  { value: "ice_cream_shop", label: "Ice cream shop" },
  { value: "instagram_seller", label: "Instagram seller" },
  { value: "bakery", label: "Bakery" },
  { value: "other", label: "Other sweets business" },
];

export const leadPreviewSchema = z.object({
  name: z.string().trim().min(1, "Enter your name.").max(100, "Keep your name under 100 characters."),
  email: z.string().trim().max(254).email("Enter a valid email, such as owner@example.com.").toLowerCase(),
  shopName: z.string().trim().min(1, "Enter your shop or business name.").max(150, "Keep your shop name under 150 characters."),
  segment: z.enum(["ice_cream_shop", "instagram_seller", "bakery", "other"], { message: "Choose your business type." }),
  website: z.string().trim().max(300, "Keep your website under 300 characters.").refine(value => {
    if (!value) return true;
    try {
      const url = new URL(value);
      return url.protocol === "https:" || url.protocol === "http:";
    } catch {
      return false;
    }
  }, "Enter a full website address, such as https://example.com."),
  instagramHandle: z.string().trim().max(31, "Keep your Instagram handle under 31 characters.").refine(value => !value || /^@?[a-z\d._]{1,30}$/i.test(value), "Enter a handle such as @yourshop, not a link."),
  city: z.string().trim().max(100, "Keep your city under 100 characters.").optional(),
  contactUrl: z.string().optional(),
});

export type LeadPreviewValues = z.infer<typeof leadPreviewSchema>;
export type LeadPreviewOutcome = "success" | "unavailable" | "rate_limited";

export const sampleLead: LeadPreviewValues = {
  name: "Robin Lee",
  email: "robin@example.com",
  shopName: "Little Batch Bakes",
  segment: "bakery",
  website: "https://example.com",
  instagramHandle: "@littlebatch.example",
  contactUrl: "",
};

/** Local screen fixture only. Never sends, logs, or stores contact details. */
export async function previewLeadSignup(values: LeadPreviewValues, outcome: LeadPreviewOutcome = "success") {
  await new Promise(resolve => setTimeout(resolve, 500));
  if (values.contactUrl) return { ok: true } as const;
  if (outcome === "unavailable") return { ok: false, code: "unavailable" } as const;
  if (outcome === "rate_limited") return { ok: false, code: "rate_limited" } as const;
  return { ok: true } as const;
}

export type UnsubscribePreview = "ready" | "expired" | "unavailable" | "invalid";

export function getUnsubscribePreview(token: string | undefined): UnsubscribePreview {
  if (token === "demo-unsubscribe") return "ready";
  if (token === "demo-expired") return "expired";
  if (token === "demo-unavailable") return "unavailable";
  return "invalid";
}

export const sampleUnsubscribeEmail = "r***@example.com";

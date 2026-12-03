import assert from "node:assert/strict";
import { test } from "node:test";
import { getUnsubscribePreview, leadPreviewSchema, previewLeadSignup, sampleLead } from "./lead-preview.ts";

test("lead details are trimmed and optional social/website fields may be empty", () => {
  const lead = leadPreviewSchema.parse({ ...sampleLead, name: " Robin ", website: "", instagramHandle: "" });
  assert.equal(lead.name, "Robin");
  assert.equal(lead.website, "");
  assert.equal(lead.instagramHandle, "");
  assert.equal(leadPreviewSchema.safeParse({ ...sampleLead, segment: "instagram_seller" }).success, true);
});

test("invalid contact details and missing required fields are rejected before submission", () => {
  for (const invalid of [{ name: " " }, { email: "not-an-email" }, { shopName: "" }, { segment: "" }, { website: "javascript:alert(1)" }, { instagramHandle: "https://instagram.com/shop" }]) {
    assert.equal(leadPreviewSchema.safeParse({ ...sampleLead, ...invalid }).success, false, JSON.stringify(invalid));
  }
});

test("signup validation normalizes email and enforces the optional city limit", () => {
  const lead = leadPreviewSchema.parse({ ...sampleLead, email: " ROBIN@EXAMPLE.COM ", city: " Sample City ", website: "http://localhost" });
  assert.equal(lead.email, "robin@example.com");
  assert.equal(lead.city, "Sample City");
  assert.equal(leadPreviewSchema.safeParse({ ...sampleLead, city: "x".repeat(101) }).success, false);
});

test("sample success never distinguishes email membership or reveals honeypot detection", async () => {
  assert.deepEqual(await previewLeadSignup(sampleLead), { ok: true });
  assert.deepEqual(await previewLeadSignup(sampleLead), { ok: true });
  assert.deepEqual(await previewLeadSignup({ ...sampleLead, contactUrl: "bot-filled" }, "unavailable"), { ok: true });
});

test("temporary sample failures can be retried without changing contact details", async () => {
  assert.deepEqual(await previewLeadSignup(sampleLead, "unavailable"), { ok: false, code: "unavailable" });
  assert.deepEqual(await previewLeadSignup(sampleLead, "rate_limited"), { ok: false, code: "rate_limited" });
  assert.deepEqual(await previewLeadSignup(sampleLead), { ok: true });
});

test("only explicit sample tokens reach an unsubscribe confirmation", () => {
  assert.equal(getUnsubscribePreview("demo-unsubscribe"), "ready");
  assert.equal(getUnsubscribePreview("demo-expired"), "expired");
  assert.equal(getUnsubscribePreview("demo-unavailable"), "unavailable");
  for (const token of [undefined, "", "real-looking-signed-token", "demo-unsubscribe "]) {
    assert.equal(getUnsubscribePreview(token), "invalid");
  }
});

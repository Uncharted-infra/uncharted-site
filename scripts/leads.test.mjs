import assert from "node:assert/strict";
import { test } from "node:test";
import { sampleLead } from "../src/lib/data/lead-preview.ts";
import { submitLead } from "../src/lib/leads.ts";
import { mapOrigin } from "../src/lib/map-origin.mjs";

test("lead submission posts the current form fields as JSON to Map", async t => {
  const fetch = t.mock.method(globalThis, "fetch", async () => new Response(null, { status: 201 }));
  assert.deepEqual(await submitLead(sampleLead), { status: "success" });
  const [url, request] = fetch.mock.calls[0].arguments;
  assert.equal(url, `${mapOrigin}/api/leads`);
  assert.equal(request.method, "POST");
  assert.equal(new Headers(request.headers).get("Content-Type"), "application/json");
  assert.deepEqual(JSON.parse(request.body), sampleLead);
});

test("lead submission maps Map responses to the four signup states", async t => {
  const fetch = t.mock.method(globalThis, "fetch");
  for (const [status, retryAfter, expected] of [
    [204, null, { status: "success" }],
    [409, null, { status: "already" }],
    [429, "30", { status: "rate_limited", retryAfterSeconds: 30 }],
    [429, "Wed, 21 Oct 2015 07:28:00 GMT", { status: "rate_limited", retryAfterSeconds: 0 }],
    [429, null, { status: "rate_limited" }],
    [429, "unknown", { status: "rate_limited" }],
    [400, null, { status: "error" }],
    [503, null, { status: "error" }],
  ]) {
    const headers = retryAfter === null ? undefined : { "Retry-After": retryAfter };
    fetch.mock.mockImplementationOnce(async () => new Response(null, { status, headers }));
    assert.deepEqual(await submitLead(sampleLead), expected);
  }
});

test("lead submission returns an error if Map is unreachable", async t => {
  t.mock.method(globalThis, "fetch", async () => { throw new TypeError("Failed to fetch"); });
  assert.deepEqual(await submitLead(sampleLead), { status: "error" });
});

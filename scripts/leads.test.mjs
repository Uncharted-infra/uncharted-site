import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { sampleLead } from "../src/lib/data/lead-preview.ts";
import { submitLead } from "../src/lib/leads.ts";

const stagingOrigin = "https://map-staging.example.com";

beforeEach(t => {
  const { NEXT_PUBLIC_TURNSTILE_SITE_KEY: previous } = process.env;
  t.after(() => {
    if (previous === undefined) delete process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
    else process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY = previous;
  });
  delete process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
});

function setLeadsOrigin(t, origin = stagingOrigin) {
  const { NEXT_PUBLIC_MAP_LEADS_ORIGIN: previous } = process.env;
  t.after(() => {
    if (previous === undefined) delete process.env.NEXT_PUBLIC_MAP_LEADS_ORIGIN;
    else process.env.NEXT_PUBLIC_MAP_LEADS_ORIGIN = previous;
  });
  process.env.NEXT_PUBLIC_MAP_LEADS_ORIGIN = origin;
}

test("lead submission posts the normalized Growth payload as JSON to Map staging", async t => {
  setLeadsOrigin(t);
  const fetch = t.mock.method(globalThis, "fetch", async () => Response.json({ ok: true }));
  const { name, shopName, segment, website, instagramHandle } = sampleLead;
  assert.deepEqual(await submitLead({ ...sampleLead, email: " ROBIN@EXAMPLE.COM ", city: " Sample City ", contactUrl: "filled" }), { status: "success" });
  const [url, request] = fetch.mock.calls[0].arguments;
  assert.equal(url, `${stagingOrigin}/api/leads`);
  assert.equal(request.method, "POST");
  assert.equal(request.redirect, "error");
  assert.equal(new Headers(request.headers).get("Content-Type"), "application/json");
  assert.deepEqual(JSON.parse(request.body), { name, email: "robin@example.com", shopName, segment, website, instagramHandle, city: "Sample City", turnstileToken: "", contactUrl: "filled" });

  assert.deepEqual(await submitLead({ ...sampleLead, website: "", instagramHandle: " ", city: "" }, "unused-token"), { status: "success" });
  assert.deepEqual(JSON.parse(fetch.mock.calls[1].arguments[1].body), { name, email: sampleLead.email, shopName, segment, turnstileToken: "" });
});

test("with Turnstile configured, submissions require and forward a widget token", async t => {
  setLeadsOrigin(t);
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY = "test-site-key";
  const fetch = t.mock.method(globalThis, "fetch", async () => Response.json({ ok: true }));

  assert.deepEqual(await submitLead(sampleLead), { status: "error" });
  assert.equal(fetch.mock.callCount(), 0);

  assert.deepEqual(await submitLead(sampleLead, "widget-token"), { status: "success" });
  assert.equal(JSON.parse(fetch.mock.calls[0].arguments[1].body).turnstileToken, "widget-token");
});

test("lead submission maps the Growth response contract to the signup states", async t => {
  setLeadsOrigin(t);
  const fetch = t.mock.method(globalThis, "fetch");
  for (const [status, body, retryAfter, expected] of [
    [200, { ok: true }, null, { status: "success" }],
    [200, { ok: false }, null, { status: "error" }],
    [201, { ok: true }, null, { status: "error" }],
    [409, { ok: false }, null, { status: "error" }],
    [429, { ok: false, code: "rate_limited" }, "30", { status: "rate_limited", retryAfterSeconds: 30 }],
    [429, { ok: false, code: "rate_limited" }, null, { status: "rate_limited" }],
    [429, { ok: false, code: "rate_limited" }, "unknown", { status: "rate_limited" }],
    [400, { ok: false, code: "invalid" }, null, { status: "error" }],
    [403, { ok: false, code: "invalid" }, null, { status: "error" }],
    [403, { ok: false, code: "spam_suspected" }, null, { status: "error" }],
    [503, { ok: false, code: "unavailable" }, null, { status: "error" }],
  ]) {
    const headers = retryAfter === null ? undefined : { "Retry-After": retryAfter };
    fetch.mock.mockImplementationOnce(async () => Response.json(body, { status, headers }));
    assert.deepEqual(await submitLead(sampleLead), expected);
  }
  fetch.mock.mockImplementationOnce(async () => new Response("not JSON"));
  assert.deepEqual(await submitLead(sampleLead), { status: "error" });
});

test("lead submission never falls back to or posts to production Map", async t => {
  setLeadsOrigin(t, "");
  const fetch = t.mock.method(globalThis, "fetch");
  delete process.env.NEXT_PUBLIC_MAP_LEADS_ORIGIN;
  assert.deepEqual(await submitLead(sampleLead), { status: "error" });
  process.env.NEXT_PUBLIC_MAP_LEADS_ORIGIN = "https://map.uncharted.sh";
  assert.deepEqual(await submitLead(sampleLead), { status: "error" });
  assert.equal(fetch.mock.callCount(), 0);
});

test("lead submission returns an error if Map is unreachable", async t => {
  setLeadsOrigin(t);
  t.mock.method(globalThis, "fetch", async () => { throw new TypeError("Failed to fetch"); });
  assert.deepEqual(await submitLead(sampleLead), { status: "error" });
});

import assert from "node:assert/strict";
import { test } from "node:test";
import { answer, FALLBACK, PICKUP_PAYMENT_ANSWER, TEAM_ROLES_ANSWER } from "./knowledge.ts";

test("topic words outrank context and match whole words", () => {
  assert.equal(answer("How can customers pay?"), PICKUP_PAYMENT_ANSWER);
  assert.equal(answer("How do customers pay at pickup?"), PICKUP_PAYMENT_ANSWER);
  assert.match(answer("What does it cost for an owner?"), /free while/);
  assert.match(answer("What is the subscription fee for a manager?"), /free while/);
  assert.match(answer("How do customers buy for pickup?"), /Customers order/);
  assert.equal(answer("Can an owner add staff?"), TEAM_ROLES_ANSWER);
  assert.equal(answer("hardware"), FALLBACK);
});

test("singular, plural and inflected queries match the same FAQ topics", () => {
  assert.match(answer("Can customers place an order?"), /Customers order from your Uncharted storefront/);
  assert.match(answer("Can customers place orders?"), /Customers order from your Uncharted storefront/);
  assert.match(answer("Are there fees?"), /free while/);
  assert.equal(answer("Do you accept credit cards?"), PICKUP_PAYMENT_ANSWER);
  assert.equal(answer("Which payments do you accept?"), PICKUP_PAYMENT_ANSWER);
  assert.match(answer("When should I reorder from my suppliers?"), /When something is running low/);
});

test("distinctive topics beat generic context regardless of how many context words match", () => {
  assert.equal(answer("How can customers pay for pickup?"), PICKUP_PAYMENT_ANSWER);
  assert.match(answer("Do you deliver orders?"), /Delivery options come later/);
  assert.match(answer("Is my shop eligible?"), /Uncharted is built for independent sweet shops/);
  assert.match(answer("Can I order more stock when it's low?"), /When something is running low/);
  assert.match(answer("Can I add a location to my account?"), /Multiple locations are on the roadmap/);
  assert.match(answer("Do you deliver customer pickup orders?"), /Delivery options come later/);
});

test("generic matches can answer on their own, but ambiguous ties do not use topic order", () => {
  assert.match(answer("Where can customers place pickup orders?"), /Customers order from your Uncharted storefront/);
  assert.equal(answer("Delivery and pricing"), FALLBACK);
});

test("preset questions return the exact answer for the current page", () => {
  const question = "What does it cost?";
  const home = [{ q: question, a: "Early shops keep their terms." }];
  const pricing = [{ q: question, a: "Every shop gets the full platform for free." }];
  assert.equal(answer("WHAT does it cost", home), home[0].a);
  assert.equal(answer(question, pricing), pricing[0].a);
});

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

test("preset questions return the exact answer for the current page", () => {
  const question = "What does it cost?";
  const home = [{ q: question, a: "Early shops keep their terms." }];
  const pricing = [{ q: question, a: "Every shop gets the full platform for free." }];
  assert.equal(answer("WHAT does it cost", home), home[0].a);
  assert.equal(answer(question, pricing), pricing[0].a);
});

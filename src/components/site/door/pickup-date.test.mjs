import assert from "node:assert/strict";
import { test } from "node:test";
import { formatPickupDate, localDate } from "./pickup-date.ts";

test("pickup dates use the local calendar and display the stored year", () => {
  assert.equal(localDate(new Date(2030, 11, 31, 23, 30)), "2030-12-31");
  assert.equal(formatPickupDate("2030-12-31"), "Dec 31, 2030");
  assert.equal(formatPickupDate("2031-01-01"), "Jan 1, 2031");
});

test("legacy pickup labels do not acquire a fabricated date", () => {
  assert.equal(formatPickupDate("Today"), "Date unavailable");
  assert.equal(formatPickupDate("Jan 1"), "Jan 1");
});

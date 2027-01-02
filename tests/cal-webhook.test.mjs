import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { test } from "node:test";
import { handleCalWebhook } from "../src/lib/cal-webhook.server.ts";

const secret = "test-secret";
const booking = {
  type: "1-1",
  organizer: { username: "ilham-wahabi" },
  uid: "private-booking-uid",
  attendees: [{ email: "visitor@example.org" }],
  additionalNotes: "private meeting notes",
  status: "ACCEPTED",
};

function deliver(triggerEvent, overrides = {}, key = secret) {
  const body = JSON.stringify({
    triggerEvent,
    createdAt: "2026-12-01T13:00:00Z",
    payload: { ...booking, ...overrides },
  });
  return handleCalWebhook(new Request("https://example.org/api/cal-webhook", {
    method: "POST",
    body,
    headers: {
      "x-cal-signature-256": createHmac("sha256", key).update(body).digest("hex"),
    },
  }));
}

function mockPostHog(t, status = 200) {
  process.env.CAL_WEBHOOK_SECRET = secret;
  process.env.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN = "test-token";
  process.env.VITE_PUBLIC_POSTHOG_HOST = "https://posthog.invalid";
  const events = [];
  t.mock.method(globalThis, "fetch", async (url, { body }) => {
    assert.equal(String(url), "https://posthog.invalid/i/v0/e/");
    events.push(JSON.parse(body));
    return new Response(null, { status });
  });
  return events;
}

test("rejects unsigned, incorrectly signed and unconfigured requests", async (t) => {
  const events = mockPostHog(t);
  assert.equal((await handleCalWebhook(new Request("https://example.org"))).status, 401);
  assert.equal((await deliver("BOOKING_CREATED", {}, "wrong-secret")).status, 401);
  delete process.env.CAL_WEBHOOK_SECRET;
  assert.equal((await deliver("BOOKING_CREATED")).status, 503);
  assert.deepEqual(events, []);
});

test("filters unrelated bookings and requires acceptance for confirmations", async (t) => {
  const events = mockPostHog(t);
  await deliver("BOOKING_CANCELLED");
  await deliver("BOOKING_CREATED", { status: "PENDING" });
  await deliver("BOOKING_CREATED", { type: "another-event" });
  await deliver("BOOKING_REQUESTED", { organizer: { username: "someone-else" } });
  assert.equal((await deliver("BOOKING_CREATED", { uid: "" })).status, 400);
  assert.deepEqual(events, []);
});

test("keeps anonymous milestones distinct and retry IDs stable", async (t) => {
  const events = mockPostHog(t);
  assert.equal((await deliver("BOOKING_REQUESTED", { status: "PENDING" })).status, 204);
  assert.equal((await deliver("BOOKING_CREATED")).status, 204);
  await deliver("BOOKING_CREATED");
  const [request, confirmation, retry] = events;
  assert.equal(request.event, "consultation_requested");
  assert.equal(confirmation.event, "consultation_confirmed");
  assert.equal(request.distinct_id, confirmation.distinct_id);
  assert.notEqual(request.uuid, confirmation.uuid);
  assert.deepEqual(confirmation, retry);
  assert.equal(confirmation.properties.$process_person_profile, false);
  assert.doesNotMatch(JSON.stringify(events), /private|visitor@example.org/);
});

test("reports failed ingestion to Cal.com", async (t) => {
  mockPostHog(t, 500);
  assert.equal((await deliver("BOOKING_CREATED")).status, 502);
});

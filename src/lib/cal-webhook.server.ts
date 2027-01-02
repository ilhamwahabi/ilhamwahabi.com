import { createHash, createHmac, timingSafeEqual } from "node:crypto";

// One deterministic UUID per booking milestone so redeliveries can be deduplicated.
function eventUuid(bookingId: string, event: string) {
  const hex = createHash("sha256").update(bookingId + event).digest("hex");
  return [
    hex.slice(0, 8),
    hex.slice(8, 12),
    "8" + hex.slice(13, 16),
    "a" + hex.slice(17, 20),
    hex.slice(20, 32),
  ].join("-");
}

export async function handleCalWebhook(request: Request) {
  const secret = process.env.CAL_WEBHOOK_SECRET;
  const token = process.env.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN;
  if (!secret || !token) return new Response(null, { status: 503 });

  const signature = request.headers
    .get("x-cal-signature-256")
    ?.replace(/^sha256=/, "");
  if (!signature || !/^[a-f0-9]{64}$/i.test(signature)) {
    return new Response(null, { status: 401 });
  }

  const body = Buffer.from(await request.arrayBuffer());
  const expected = createHmac("sha256", secret).update(body).digest();
  if (!timingSafeEqual(expected, Buffer.from(signature, "hex"))) {
    return new Response(null, { status: 401 });
  }

  let data;
  try {
    data = JSON.parse(body.toString("utf8"));
  } catch {
    return new Response(null, { status: 400 });
  }

  const { triggerEvent, payload, createdAt } = data ?? {};
  const ok = new Response(null, { status: 204 });
  if (triggerEvent !== "BOOKING_REQUESTED" && triggerEvent !== "BOOKING_CREATED") {
    return ok;
  }
  if (payload?.type !== "1-1" || payload.organizer?.username !== "ilham-wahabi") {
    return ok;
  }
  if (triggerEvent === "BOOKING_CREATED" && payload.status !== "ACCEPTED") {
    return ok;
  }

  const timestamp = new Date(createdAt);
  if (
    typeof payload.uid !== "string" ||
    !payload.uid.trim() ||
    typeof createdAt !== "string" ||
    !Number.isFinite(timestamp.getTime())
  ) {
    return new Response(null, { status: 400 });
  }

  const event =
    triggerEvent === "BOOKING_REQUESTED"
      ? "consultation_requested"
      : "consultation_confirmed";
  // Scope attribution to a booking. Never forward the payload or attendee data.
  const bookingId = createHash("sha256")
    .update("cal:" + payload.uid)
    .digest("hex");
  const host = process.env.VITE_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com";

  // Check ingestion directly so a failed delivery isn't acknowledged to Cal.com.
  try {
    const response = await fetch(new URL("/i/v0/e/", host), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(3000),
      body: JSON.stringify({
        api_key: token,
        event,
        distinct_id: "cal:" + bookingId,
        uuid: eventUuid(bookingId, event),
        timestamp,
        properties: {
          $process_person_profile: false,
          $geoip_disable: true,
          provider: "cal.com",
        },
      }),
    });
    if (response.ok) return ok;
  } catch {
    // Avoid logging request data on network errors or timeouts.
  }
  return new Response(null, { status: 502 });
}

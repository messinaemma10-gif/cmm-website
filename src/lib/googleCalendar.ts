import { createSign } from "node:crypto";
import type { AvailableSlot } from "@/lib/schedule";
import { TIME_ZONE } from "@/lib/site";

// Connects to the business Google Calendar through a service account that the
// calendar has been shared with. Turned on by two hosting settings:
//   GOOGLE_CALENDAR_ID           the business Gmail address
//   GOOGLE_SERVICE_ACCOUNT_JSON  the full contents of the service account key file
// Until both are set, every slot in business hours is offered.

const API = "https://www.googleapis.com/calendar/v3";
const TOKEN_URL = "https://oauth2.googleapis.com/token";

export function calendarConnected() {
  return Boolean(process.env.GOOGLE_CALENDAR_ID && process.env.GOOGLE_SERVICE_ACCOUNT_JSON);
}

function calendarId() {
  return process.env.GOOGLE_CALENDAR_ID!.trim();
}

async function getAccessToken() {
  const key = JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_JSON!) as {
    client_email: string;
    private_key: string;
  };
  const now = Math.floor(Date.now() / 1000);
  const encode = (value: object) => Buffer.from(JSON.stringify(value)).toString("base64url");
  const unsigned = `${encode({ alg: "RS256", typ: "JWT" })}.${encode({
    iss: key.client_email,
    scope: "https://www.googleapis.com/auth/calendar",
    aud: TOKEN_URL,
    iat: now,
    exp: now + 3600,
  })}`;
  const signature = createSign("RSA-SHA256").update(unsigned).sign(key.private_key, "base64url");

  const res = await fetch(TOKEN_URL, {
    method: "POST",
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${unsigned}.${signature}`,
    }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Google sign-in failed (${res.status})`);
  return ((await res.json()) as { access_token: string }).access_token;
}

async function calendarPost(path: string, body: object) {
  const res = await fetch(`${API}${path}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${await getAccessToken()}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Google Calendar request failed (${res.status})`);
  return res.json();
}

/** Drops any slot that overlaps something on the calendar. Throws if it can't check. */
export async function removeBusySlots(slots: AvailableSlot[]): Promise<AvailableSlot[]> {
  if (slots.length === 0) return slots;
  const data = await calendarPost("/freeBusy", {
    timeMin: slots[0].start,
    timeMax: slots[slots.length - 1].end,
    items: [{ id: calendarId() }],
  });
  // Google answers 200 with an error inside when the calendar isn't shared.
  const calendar = data.calendars?.[calendarId()];
  if (!calendar || calendar.errors?.length) {
    throw new Error("Google Calendar isn't shared with the website's service account");
  }
  const busy = (calendar.busy ?? []) as AvailableSlot[];
  return slots.filter(
    (slot) =>
      !busy.some(
        (event) =>
          Date.parse(slot.start) < Date.parse(event.end) &&
          Date.parse(slot.end) > Date.parse(event.start)
      )
  );
}

/** Holds the time on the calendar as a tentative event until Conner confirms. */
export async function addTentativeEvent(event: {
  summary: string;
  description: string;
  location: string;
  slot: AvailableSlot;
}) {
  await calendarPost(`/calendars/${encodeURIComponent(calendarId())}/events`, {
    summary: event.summary,
    description: event.description,
    location: event.location,
    status: "tentative",
    transparency: "opaque",
    start: { dateTime: event.slot.start, timeZone: TIME_ZONE },
    end: { dateTime: event.slot.end, timeZone: TIME_ZONE },
  });
}

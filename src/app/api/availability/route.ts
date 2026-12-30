import { NextRequest, NextResponse } from "next/server";
import { TIME_ZONE } from "@/lib/site";

export type AvailableSlot = {
  start: string; // ISO
  end: string; // ISO
};

// The server runs on UTC, so "9 AM" has to be worked out in Eastern time
// (including daylight saving) or visitors are offered times like 4 AM.
function easternTime(year: number, month: number, day: number, hour: number) {
  const guess = new Date(Date.UTC(year, month, day, hour));
  const shownHour = Number(
    new Intl.DateTimeFormat("en-US", {
      timeZone: TIME_ZONE,
      hour: "2-digit",
      hourCycle: "h23",
    }).format(guess)
  );
  return new Date(guess.getTime() + (hour - shownHour) * 3_600_000);
}

// TEMPORARY MOCK DATA.
// In production this route should call the Google Calendar API
// (freebusy.query against Conner's connected calendar), subtract
// existing events, and return only genuinely open slots. Requires:
//   1. A Google Cloud project with the Calendar API enabled
//   2. OAuth consent + a refresh token stored server-side for Conner's account
//   3. Business hours / buffer rules (e.g. no same-day booking, drive time between jobs)
export async function GET(request: NextRequest) {
  const durationMinutes = Number(
    request.nextUrl.searchParams.get("duration") ?? 60
  );

  const slots: AvailableSlot[] = [];
  // Today's date in Eastern time, as YYYY-MM-DD.
  const [year, month, today] = new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE })
    .format(new Date())
    .split("-")
    .map(Number);
  const workHours = [9, 11, 13, 15]; // mock start hours (24h)

  for (let dayOffset = 1; dayOffset <= 10 && slots.length < 12; dayOffset++) {
    const day = new Date(Date.UTC(year, month - 1, today + dayOffset));
    const isWeekend = day.getUTCDay() === 0 || day.getUTCDay() === 6;
    if (isWeekend) continue;

    for (const hour of workHours) {
      const start = easternTime(
        day.getUTCFullYear(),
        day.getUTCMonth(),
        day.getUTCDate(),
        hour
      );
      const end = new Date(start.getTime() + durationMinutes * 60_000);
      slots.push({ start: start.toISOString(), end: end.toISOString() });
    }
  }

  return NextResponse.json({ slots });
}

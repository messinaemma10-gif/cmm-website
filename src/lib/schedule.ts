import { TIME_ZONE } from "@/lib/site";

export type AvailableSlot = {
  start: string; // ISO
  end: string; // ISO
};

// Consultations run 8 AM to 6 PM Eastern, seven days a week, starting on the
// hour. The last one offered is whichever still finishes by closing time.
const OPEN_HOUR = 8;
const CLOSE_HOUR = 18;
const DAYS_AHEAD = 10;

// Days with no consultations, as YYYY-MM-DD.
const BLOCKED_DATES = ["2026-12-31", "2027-01-01"];

// The server runs on UTC, so "8 AM" has to be worked out in Eastern time
// (including daylight saving) or visitors are offered times like 3 AM.
function easternTime(day: Date, hour: number) {
  const guess = new Date(day.getTime() + hour * 3_600_000);
  const shownHour = Number(
    new Intl.DateTimeFormat("en-US", {
      timeZone: TIME_ZONE,
      hour: "2-digit",
      hourCycle: "h23",
    }).format(guess)
  );
  return new Date(guess.getTime() + (hour - shownHour) * 3_600_000);
}

// Every slot inside business hours, starting tomorrow. Conner's calendar is
// checked separately (see googleCalendar.ts).
export function getBusinessSlots(durationMinutes: number): AvailableSlot[] {
  const [year, month, today] = new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE })
    .format(new Date())
    .split("-")
    .map(Number);

  const slots: AvailableSlot[] = [];
  for (let offset = 1; offset <= DAYS_AHEAD; offset++) {
    const day = new Date(Date.UTC(year, month - 1, today + offset));
    if (BLOCKED_DATES.includes(day.toISOString().slice(0, 10))) continue;

    for (let hour = OPEN_HOUR; hour * 60 + durationMinutes <= CLOSE_HOUR * 60; hour++) {
      const start = easternTime(day, hour);
      const end = new Date(start.getTime() + durationMinutes * 60_000);
      slots.push({ start: start.toISOString(), end: end.toISOString() });
    }
  }
  return slots;
}

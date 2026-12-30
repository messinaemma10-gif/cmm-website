import { NextRequest, NextResponse } from "next/server";
import { calendarConnected, removeBusySlots } from "@/lib/googleCalendar";
import { PROJECT_TYPES } from "@/lib/projectTypes";
import { getBusinessSlots } from "@/lib/schedule";

export async function GET(request: NextRequest) {
  const requested = Number(request.nextUrl.searchParams.get("duration"));
  const durationMinutes = PROJECT_TYPES.some((p) => p.durationMinutes === requested)
    ? requested
    : 60;
  const slots = getBusinessSlots(durationMinutes);

  if (!calendarConnected()) return NextResponse.json({ slots });

  try {
    return NextResponse.json({ slots: await removeBusySlots(slots) });
  } catch (error) {
    // Better to offer nothing than a time Conner is already booked.
    console.error("Could not check the calendar:", error);
    return NextResponse.json({ slots: [] }, { status: 503 });
  }
}

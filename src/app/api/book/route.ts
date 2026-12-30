import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { addTentativeEvent, calendarConnected, removeBusySlots } from "@/lib/googleCalendar";
import { PROJECT_TYPES } from "@/lib/projectTypes";
import { getBusinessSlots } from "@/lib/schedule";
import { CONTACT_EMAIL, PHONE_DISPLAY, TIME_ZONE } from "@/lib/site";

export type BookingRequest = {
  projectType: string;
  description: string;
  address: string;
  budget: string;
  name: string;
  email: string;
  phone: string;
  slotStart: string;
  slotEnd: string;
};

// Where new requests are sent. Set BOOKING_NOTIFY_EMAIL in the hosting settings
// to use a different inbox, or several separated by commas.
const NOTIFY_EMAILS = (process.env.BOOKING_NOTIFY_EMAIL || CONTACT_EMAIL)
  .split(",")
  .map((email) => email.trim())
  .filter(Boolean);

// Never tell a visitor "request sent" when nobody was notified.
function notSent() {
  return NextResponse.json(
    {
      error: `We couldn't send your request. Please call or text ${PHONE_DISPLAY} and we'll get you scheduled.`,
    },
    { status: 502 }
  );
}

function formatSlot(iso: string) {
  return new Date(iso).toLocaleString("en-US", {
    timeZone: TIME_ZONE,
    weekday: "long",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

// TODO: persist requests to a database (e.g. Supabase) so they become
// durable lead-gen data, not just an email and a calendar hold.
export async function POST(request: NextRequest) {
  const body = (await request.json()) as Partial<BookingRequest>;

  const required: (keyof BookingRequest)[] = [
    "projectType",
    "description",
    "address",
    "budget",
    "name",
    "email",
    "phone",
    "slotStart",
    "slotEnd",
  ];
  const missing = required.filter((key) => !body[key]);

  if (missing.length > 0) {
    return NextResponse.json(
      { error: `Missing required fields: ${missing.join(", ")}` },
      { status: 400 }
    );
  }

  const projectType = PROJECT_TYPES.find((p) => p.id === body.projectType);
  if (!projectType) {
    return NextResponse.json({ error: "Please choose a project type." }, { status: 400 });
  }
  const projectLabel = projectType.label;

  const slot = getBusinessSlots(projectType.durationMinutes).find(
    (s) => s.start === body.slotStart
  );
  const slotTaken = NextResponse.json(
    { error: "That time is no longer open. Please go back and pick another." },
    { status: 409 }
  );
  if (!slot) return slotTaken;

  const details = [
    `Name: ${body.name}`,
    `Email: ${body.email}`,
    `Phone: ${body.phone}`,
    `Project type: ${projectLabel}`,
    `Description: ${body.description}`,
    `Address: ${body.address}`,
    `Budget: ${body.budget}`,
    `Requested time: ${formatSlot(slot.start)}`,
  ].join("\n");

  // Hold the time on the calendar. If Google is down, the request still goes
  // out by email with a note that the calendar wasn't updated.
  let calendarNote = "";
  let onCalendar = false;
  if (calendarConnected()) {
    try {
      if ((await removeBusySlots([slot])).length === 0) return slotTaken;
      await addTentativeEvent({
        summary: `TENTATIVE: ${projectLabel} consultation, ${body.name}`,
        description: details,
        location: body.address!,
        slot,
      });
      onCalendar = true;
      calendarNote = "This time is held on your calendar as tentative.";
    } catch (error) {
      console.error("Could not add the booking to the calendar:", error);
      calendarNote = "Heads up: this could NOT be added to your calendar. Please add it yourself.";
    }
  }

  // Strip invisible/zero-width characters that can sneak in when an API key
  // is copy-pasted through a browser or chat UI (e.g. U+200B zero-width space).
  const zeroWidthPattern = new RegExp(
    "[" + String.fromCharCode(0x200b, 0x200c, 0x200d, 0xfeff) + "\\s]",
    "g"
  );
  const resendApiKey = process.env.RESEND_API_KEY?.replace(
    zeroWidthPattern,
    ""
  );

  if (resendApiKey) {
    try {
      const resend = new Resend(resendApiKey);
      // Resend reports most failures in `error` instead of throwing.
      const { error } = await resend.emails.send({
        from: "CMM Website <bookings@cmmcontractingsolutions.com>",
        to: NOTIFY_EMAILS,
        replyTo: body.email,
        subject: `New consultation request from ${body.name} (${projectLabel})`,
        text: [
          `New booking request from the website:`,
          ``,
          details,
          ...(calendarNote ? [``, calendarNote] : []),
        ].join("\n"),
      });
      if (error) {
        console.error("Resend rejected the booking notification:", error);
        if (!onCalendar) return notSent();
      }
    } catch (error) {
      console.error("Failed to send booking notification email:", error);
      if (!onCalendar) return notSent();
    }
  } else {
    console.warn(
      "RESEND_API_KEY not set — skipping email, logging booking instead:",
      body
    );
    if (process.env.NODE_ENV === "production" && !onCalendar) return notSent();
  }

  return NextResponse.json({ ok: true, status: "pending" });
}

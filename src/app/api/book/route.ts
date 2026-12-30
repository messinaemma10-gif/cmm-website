import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { PROJECT_TYPES } from "@/lib/projectTypes";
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
// durable lead-gen data, not just an email. TODO: create a Google Calendar
// event on Conner's calendar via the Calendar API once he connects it.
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

  const projectLabel =
    PROJECT_TYPES.find((p) => p.id === body.projectType)?.label ??
    body.projectType;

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
          `Name: ${body.name}`,
          `Email: ${body.email}`,
          `Phone: ${body.phone}`,
          `Project type: ${projectLabel}`,
          `Description: ${body.description}`,
          `Address: ${body.address}`,
          `Budget: ${body.budget}`,
          `Requested time: ${formatSlot(body.slotStart!)}`,
        ].join("\n"),
      });
      if (error) {
        console.error("Resend rejected the booking notification:", error);
        return notSent();
      }
    } catch (error) {
      console.error("Failed to send booking notification email:", error);
      return notSent();
    }
  } else {
    console.warn(
      "RESEND_API_KEY not set — skipping email, logging booking instead:",
      body
    );
    if (process.env.NODE_ENV === "production") return notSent();
  }

  return NextResponse.json({ ok: true, status: "pending" });
}

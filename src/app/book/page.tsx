import type { Metadata } from "next";
import BookingForm from "@/components/booking/BookingForm";

export const metadata: Metadata = {
  title: "Book a Consultation | CMM Contracting Solutions",
  description:
    "Request a free consultation with CMM Contracting Solutions in Hudson, Ohio and the Akron area. Pick a time and we'll confirm.",
};

export default function BookPage() {
  return <BookingForm />;
}

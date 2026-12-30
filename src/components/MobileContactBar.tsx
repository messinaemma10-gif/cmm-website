"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PHONE_E164 } from "@/lib/site";

const itemClass =
  "flex-1 py-4 text-center font-mono text-sm font-semibold uppercase tracking-widest";

export default function MobileContactBar() {
  // Stay out of the way while someone is filling in the booking form.
  if (usePathname() === "/book") return null;

  return (
    <nav
      aria-label="Quick contact"
      className="sticky bottom-0 z-40 flex border-t-2 border-black bg-white pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <a href={`tel:${PHONE_E164}`} className={`${itemClass} border-r-2 border-black text-black`}>
        Call
      </a>
      <a href={`sms:${PHONE_E164}`} className={`${itemClass} border-r-2 border-black text-black`}>
        Text
      </a>
      <Link href="/book" className={`${itemClass} bg-wine text-white`}>
        Quote
      </Link>
    </nav>
  );
}

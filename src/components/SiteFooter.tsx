import Link from "next/link";
import { SERVICE_PAGES } from "@/lib/servicePages";
import { CONTACT_EMAIL, PHONE_DISPLAY, PHONE_E164 } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer id="service-area" className="border-t-2 border-black bg-black text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-2xl tracking-wide text-white">CMM CONTRACTING SOLUTIONS</p>
          <p className="mt-3 max-w-xs text-sm text-white/70">
            Built on construction and hospitality. Two trades, one standard,
            based in Hudson, Ohio.
          </p>
        </div>

        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-oak">
            Services
          </p>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            {SERVICE_PAGES.map((page) => (
              <li key={page.slug}>
                <Link href={`/services/${page.slug}`} className="transition hover:text-oak">
                  {page.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-oak">
            Service Area
          </p>
          <p className="mt-3 text-sm leading-relaxed text-white/70">
            Hudson, Ohio &amp; the greater Northeast Ohio / Akron area
          </p>
        </div>

        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-oak">
            Get in Touch
          </p>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            <li>
              <Link href="/book" className="transition hover:text-oak">
                Request a free consultation →
              </Link>
            </li>
            <li>
              <a href={`tel:${PHONE_E164}`} className="transition hover:text-oak">
                Call {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a href={`sms:${PHONE_E164}`} className="transition hover:text-oak">
                Send a text
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className="[overflow-wrap:anywhere] transition hover:text-oak">
                {CONTACT_EMAIL}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-5 text-center font-mono text-xs uppercase tracking-widest text-white/40">
        © {new Date().getFullYear()} CMM Contracting Solutions. All rights reserved.
      </div>
    </footer>
  );
}

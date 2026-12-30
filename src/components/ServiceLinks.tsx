import Image from "next/image";
import Link from "next/link";
import { SERVICE_PAGES } from "@/lib/servicePages";

export default function ServiceLinks() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {SERVICE_PAGES.map((page) => (
        <Link
          key={page.slug}
          href={`/services/${page.slug}`}
          className="block border-2 border-black bg-white transition hover:-translate-y-1 hover:shadow-[4px_4px_0_#4a2934]"
        >
          <div className="relative aspect-[4/3] overflow-hidden border-b-2 border-black">
            <Image
              src={page.image}
              alt={page.imageAlt}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <p className="p-4 font-display text-xl tracking-wide text-black">
            {page.name} <span className="text-wine">→</span>
          </p>
        </Link>
      ))}
    </div>
  );
}

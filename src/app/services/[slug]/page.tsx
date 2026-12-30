import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ScrollReveal from "@/components/ScrollReveal";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolio";
import { SERVICE_PAGES } from "@/lib/servicePages";
import { PHONE_DISPLAY, PHONE_E164 } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = SERVICE_PAGES.find((p) => p.slug === slug);
  if (!page) return {};
  return { title: page.metaTitle, description: page.metaDescription };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const page = SERVICE_PAGES.find((p) => p.slug === slug);
  if (!page) notFound();

  const projects = PORTFOLIO_PROJECTS.filter((p) => page.projectSlugs.includes(p.slug));
  const otherPages = SERVICE_PAGES.filter((p) => p.slug !== page.slug);

  return (
    <div>
      <section className="border-b-2 border-black bg-sand">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-2 md:items-center md:py-20">
          <div>
            <Link
              href="/services"
              className="font-mono text-xs font-semibold uppercase tracking-widest text-wine hover:text-wine-dark"
            >
              ← All Services
            </Link>
            <h1 className="mt-6 font-display text-4xl uppercase leading-tight tracking-wide text-black md:text-5xl">
              {page.heading}
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-black/75">{page.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link
                href="/book"
                className="border-2 border-black bg-wine px-6 py-3 font-mono text-sm font-semibold uppercase tracking-widest text-white shadow-[4px_4px_0_#0d0a0a] transition hover:bg-wine-dark hover:shadow-[2px_2px_0_#0d0a0a]"
              >
                Request a Quote
              </Link>
              <a
                href={`tel:${PHONE_E164}`}
                className="font-mono text-sm font-semibold text-wine hover:text-wine-dark"
              >
                {PHONE_DISPLAY}
              </a>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden border-2 border-black">
            <Image
              src={page.image}
              alt={page.imageAlt}
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="font-display text-3xl tracking-wide text-black">WHAT WE DO</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {page.highlights.map((item) => (
            <div key={item.title} className="border-2 border-black bg-white p-6">
              <h3 className="font-display text-xl tracking-wide text-black">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-black/70">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y-2 border-black bg-cool">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="font-display text-3xl tracking-wide text-black">SEE THE WORK</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ScrollReveal key={project.slug}>
                <Link
                  href={`/portfolio/${project.slug}`}
                  className="block h-full border-2 border-black bg-white transition hover:-translate-y-1 hover:shadow-[4px_4px_0_#4a2934]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden border-b-2 border-black">
                    <Image
                      src={project.cover}
                      alt={project.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <p className="font-mono text-xs font-semibold uppercase tracking-widest text-wine">
                      {project.location}
                    </p>
                    <h3 className="mt-1 font-display text-xl tracking-wide text-black">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-black/70">{project.summary}</p>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="font-display text-2xl tracking-wide text-black">MORE WE TAKE ON</h2>
        <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
          {otherPages.map((other) => (
            <li key={other.slug}>
              <Link
                href={`/services/${other.slug}`}
                className="font-mono text-sm font-semibold uppercase tracking-widest text-wine hover:text-wine-dark"
              >
                {other.name} →
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

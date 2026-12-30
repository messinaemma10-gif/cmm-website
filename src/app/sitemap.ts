import type { MetadataRoute } from "next";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolio";
import { SERVICE_PAGES } from "@/lib/servicePages";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/services",
    ...SERVICE_PAGES.map((page) => `/services/${page.slug}`),
    "/portfolio",
    ...PORTFOLIO_PROJECTS.map((project) => `/portfolio/${project.slug}`),
    "/reviews",
    "/about",
    "/book",
  ];
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}

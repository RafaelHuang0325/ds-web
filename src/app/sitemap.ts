import type { MetadataRoute } from "next";
import { routes, serviceSlugs } from "@/lib/routes";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    routes.home,
    routes.about,
    routes.services,
    routes.aiVisibility,
    routes.faq,
    routes.contact,
    routes.cases,
  ];

  const servicePages = serviceSlugs.map((slug) => routes.service(slug));

  return [...staticPages, ...servicePages].map((path) => ({
    url: absoluteUrl(path),
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path === routes.home ? 1 : 0.8,
  }));
}

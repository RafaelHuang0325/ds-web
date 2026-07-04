import type { Metadata } from "next";
import { ServicesHubClient } from "@/components/pages/HubPageClients";
import { zh } from "@/i18n/dictionaries/zh";
import { buildPageMetadata } from "@/lib/seo";
import { routes } from "@/lib/routes";

export const metadata: Metadata = buildPageMetadata(
  zh.pages.servicesHub.meta.title,
  zh.pages.servicesHub.meta.description,
  routes.services
);

export default function ServicesPage() {
  return <ServicesHubClient />;
}

import type { Metadata } from "next";
import { AiVisibilityPageClient } from "@/components/pages/AiVisibilityPageClient";
import { zh } from "@/i18n/dictionaries/zh";
import { buildPageMetadata } from "@/lib/seo";
import { routes } from "@/lib/routes";

export const metadata: Metadata = buildPageMetadata(
  zh.geoAeo.meta.title,
  zh.geoAeo.meta.description,
  routes.aiVisibility
);

export default function AiVisibilityPage() {
  return <AiVisibilityPageClient />;
}

import type { Metadata } from "next";
import { CasesPageClient } from "@/components/pages/MiscPageClients";
import { zh } from "@/i18n/dictionaries/zh";
import { buildPageMetadata } from "@/lib/seo";
import { routes } from "@/lib/routes";

export const metadata: Metadata = buildPageMetadata(
  zh.pages.cases.meta.title,
  zh.pages.cases.meta.description,
  routes.cases
);

export default function CasesPage() {
  return <CasesPageClient />;
}

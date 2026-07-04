import type { Metadata } from "next";
import { FaqPageClient } from "@/components/pages/MiscPageClients";
import { FaqPageJsonLd } from "@/components/seo/FaqPageJsonLd";
import { zh } from "@/i18n/dictionaries/zh";
import { buildPageMetadata } from "@/lib/seo";
import { routes } from "@/lib/routes";

export const metadata: Metadata = buildPageMetadata(
  zh.pages.faq.meta.title,
  zh.pages.faq.meta.description,
  routes.faq
);

export default function FaqPage() {
  return (
    <>
      <FaqPageJsonLd />
      <FaqPageClient />
    </>
  );
}

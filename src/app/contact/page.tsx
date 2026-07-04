import type { Metadata } from "next";
import { ContactPageClient } from "@/components/pages/MiscPageClients";
import { buildPageMetadata } from "@/lib/seo";
import { routes } from "@/lib/routes";
import { COMPANY } from "@/lib/entity";

export const metadata: Metadata = buildPageMetadata(
  `联系我们 | ${COMPANY.legalName}`,
  `联系${COMPANY.legalName}，咨询不良企业处置、企业盘活与企业优化配置服务。`,
  routes.contact
);

export default function ContactPage() {
  return <ContactPageClient />;
}

import type { Metadata } from "next";
import { AboutPageClient } from "@/components/pages/AboutPageClient";
import { buildPageMetadata } from "@/lib/seo";
import { routes } from "@/lib/routes";
import { COMPANY } from "@/lib/entity";

export const metadata: Metadata = buildPageMetadata(
  "关于深圳市鼎善企业管理顾问有限公司",
  COMPANY.standardDescription,
  routes.about
);

export default function AboutPage() {
  return <AboutPageClient />;
}

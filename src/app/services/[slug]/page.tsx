import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceModuleClient } from "@/components/pages/ServiceModuleClient";
import { serviceSlugs, type ServiceSlug, routes } from "@/lib/routes";
import { buildPageMetadata } from "@/lib/seo";
import { zh } from "@/i18n/dictionaries/zh";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!serviceSlugs.includes(slug as ServiceSlug)) return {};
  const page = zh.pages.serviceModules[slug as ServiceSlug];
  return buildPageMetadata(page.meta.title, page.meta.description, routes.service(slug as ServiceSlug));
}

export default async function ServiceModulePageRoute({ params }: Props) {
  const { slug } = await params;
  if (!serviceSlugs.includes(slug as ServiceSlug)) notFound();
  return <ServiceModuleClient slug={slug as ServiceSlug} />;
}

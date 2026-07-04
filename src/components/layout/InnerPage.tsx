"use client";

import { PageShell, PageHero } from "@/components/layout/PageShell";
import { PageMeta } from "@/components/layout/PageMeta";
import { BreadcrumbListJsonLd } from "@/components/seo/BreadcrumbListJsonLd";
import { useLocale } from "@/context/LocaleProvider";
import { routes } from "@/lib/routes";

interface InnerPageProps {
  meta: { title: string; description: string };
  hero: { title: string; description: string };
  breadcrumbs?: { label: string; href?: string }[];
  canonicalPath?: string;
  children: React.ReactNode;
}

export function InnerPage({
  meta,
  hero,
  breadcrumbs,
  canonicalPath,
  children,
}: InnerPageProps) {
  return (
    <PageShell>
      <PageMeta title={meta.title} description={meta.description} />
      {breadcrumbs && canonicalPath && (
        <BreadcrumbListJsonLd items={breadcrumbs} currentPath={canonicalPath} />
      )}
      <PageHero
        title={hero.title}
        description={hero.description}
        breadcrumbs={breadcrumbs}
      />
      {children}
    </PageShell>
  );
}

export function useHomeCrumb() {
  const { t } = useLocale();
  return { label: t.breadcrumbs.home, href: routes.home };
}

export function useServicesBreadcrumbs(current: string) {
  const { t } = useLocale();
  const home = useHomeCrumb();
  return [
    home,
    { label: t.breadcrumbs.services, href: routes.services },
    { label: current },
  ];
}

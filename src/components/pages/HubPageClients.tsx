"use client";

import { ServicesHubContent } from "@/components/pages/HubPages";
import { InnerPage, useHomeCrumb } from "@/components/layout/InnerPage";
import { useLocale } from "@/context/LocaleProvider";
import { routes } from "@/lib/routes";

export function ServicesHubClient() {
  const { t } = useLocale();
  const home = useHomeCrumb();

  return (
    <InnerPage
      meta={t.pages.servicesHub.meta}
      hero={t.pages.servicesHub.hero}
      breadcrumbs={[home, { label: t.nav.services }]}
      canonicalPath={routes.services}
    >
      <ServicesHubContent />
    </InnerPage>
  );
}

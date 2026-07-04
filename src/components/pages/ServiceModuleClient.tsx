"use client";

import { ServiceModulePage } from "@/components/pages/ServiceModulePage";
import {
  InnerPage,
  useServicesBreadcrumbs,
} from "@/components/layout/InnerPage";
import { ServiceJsonLd } from "@/components/seo/ServiceJsonLd";
import { useLocale } from "@/context/LocaleProvider";
import { absoluteUrl } from "@/lib/seo";
import type { ServiceSlug } from "@/lib/routes";
import { routes } from "@/lib/routes";

export function ServiceModuleClient({ slug }: { slug: ServiceSlug }) {
  const { t } = useLocale();
  const page = t.pages.serviceModules[slug];
  const breadcrumbs = useServicesBreadcrumbs(page.hero.title);
  const servicePath = routes.service(slug);

  return (
    <InnerPage
      meta={page.meta}
      hero={page.hero}
      breadcrumbs={breadcrumbs}
      canonicalPath={servicePath}
    >
      <ServiceJsonLd
        name={page.hero.title}
        description={page.whatIs}
        url={absoluteUrl(servicePath)}
        keywords={page.keywords}
      />
      <ServiceModulePage slug={slug} />
    </InnerPage>
  );
}

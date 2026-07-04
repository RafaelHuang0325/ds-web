"use client";

import { AiVisibilityPageContent } from "@/components/pages/AiVisibilityPageContent";
import { InnerPage, useHomeCrumb } from "@/components/layout/InnerPage";
import { ServiceJsonLd } from "@/components/seo/ServiceJsonLd";
import { useLocale } from "@/context/LocaleProvider";
import { absoluteUrl } from "@/lib/seo";
import { routes } from "@/lib/routes";

export function AiVisibilityPageClient() {
  const { t } = useLocale();
  const g = t.geoAeo;
  const home = useHomeCrumb();
  const breadcrumbs = [
    home,
    { label: t.breadcrumbs.services, href: routes.services },
    { label: g.hero.title },
  ];

  return (
    <InnerPage
      meta={g.meta}
      hero={g.hero}
      breadcrumbs={breadcrumbs}
      canonicalPath={routes.aiVisibility}
    >
      <ServiceJsonLd
        name={g.hero.title}
        description={g.hero.description}
        url={absoluteUrl(routes.aiVisibility)}
        keywords={["AI visibility", "GEO", "AEO", "LLMO"]}
      />
      <AiVisibilityPageContent />
    </InnerPage>
  );
}

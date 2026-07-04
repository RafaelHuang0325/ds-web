"use client";

import { AboutPageContent } from "@/components/pages/AboutPageContent";
import {
  InnerPage,
  useHomeCrumb,
} from "@/components/layout/InnerPage";
import { useLocale } from "@/context/LocaleProvider";
import { routes } from "@/lib/routes";

export function AboutPageClient() {
  const { t } = useLocale();
  const home = useHomeCrumb();

  return (
    <InnerPage
      meta={t.pages.about.meta}
      hero={t.pages.about.hero}
      breadcrumbs={[home, { label: t.nav.about }]}
      canonicalPath={routes.about}
    >
      <AboutPageContent />
    </InnerPage>
  );
}

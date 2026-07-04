"use client";

import { CasesPageContent } from "@/components/cases/CaseCard";
import {
  ContactPageContent,
  FaqPageContent,
} from "@/components/pages/CasesContactPages";
import { InnerPage, useHomeCrumb } from "@/components/layout/InnerPage";
import { useLocale } from "@/context/LocaleProvider";
import { routes } from "@/lib/routes";

export function CasesPageClient() {
  const { t } = useLocale();
  const home = useHomeCrumb();

  return (
    <InnerPage
      meta={t.pages.cases.meta}
      hero={t.pages.cases.hero}
      breadcrumbs={[home, { label: t.nav.cases }]}
      canonicalPath={routes.cases}
    >
      <CasesPageContent />
    </InnerPage>
  );
}

export function ContactPageClient() {
  const { t } = useLocale();
  const home = useHomeCrumb();

  return (
    <InnerPage
      meta={t.pages.contact.meta}
      hero={t.pages.contact.hero}
      breadcrumbs={[home, { label: t.nav.contact }]}
      canonicalPath={routes.contact}
    >
      <ContactPageContent />
    </InnerPage>
  );
}

export function FaqPageClient() {
  const { t } = useLocale();
  const home = useHomeCrumb();

  return (
    <InnerPage
      meta={t.pages.faq.meta}
      hero={t.pages.faq.hero}
      breadcrumbs={[home, { label: t.nav.faq }]}
      canonicalPath={routes.faq}
    >
      <FaqPageContent />
    </InnerPage>
  );
}

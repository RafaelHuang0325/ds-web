"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { InnerCard } from "@/components/ui/InnerCard";
import { PageContent } from "@/components/layout/PageContent";
import { useLocale } from "@/context/LocaleProvider";
import { routes, serviceSlugs } from "@/lib/routes";

export function ServicesHubContent() {
  const { t } = useLocale();

  return (
    <PageContent>
      <p className="mb-12 max-w-3xl text-sm leading-relaxed text-inner-muted">
        {t.pages.servicesHub.intro}
      </p>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {serviceSlugs.map((slug, i) => {
          const mod = t.pages.serviceModules[slug];
          const sol = t.solutions.items[i];
          return (
            <Link key={slug} href={routes.service(slug)} className="group">
              <InnerCard hover accent className="h-full">
                <p className="font-sans text-[11px] inner-gold-label tracking-[0.2em]">
                  {sol.category}
                </p>
                <h2 className="mt-4 font-sans text-lg font-semibold text-inner-text group-hover:text-gold-vi md:text-xl">
                  {mod.hero.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-inner-muted">{mod.hero.description}</p>
                <span className="mt-6 inline-flex items-center gap-1 font-sans text-sm font-semibold text-gold-vi">
                  {t.commonPage.learnMore}
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </InnerCard>
            </Link>
          );
        })}
      </div>
    </PageContent>
  );
}

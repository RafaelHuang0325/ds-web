"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { InnerCard } from "@/components/ui/InnerCard";
import { Button } from "@/components/ui/Button";
import { PageContent } from "@/components/layout/PageContent";
import { useLocale } from "@/context/LocaleProvider";
import { routes, serviceSlugs } from "@/lib/routes";

export function AboutPageContent() {
  const { t } = useLocale();

  return (
    <PageContent>
      <section className="mb-14 max-w-3xl">
        <p className="text-lg leading-relaxed text-inner-muted">{t.entity.standardDescription}</p>
      </section>

      <section className="mb-14">
        <h2 className="font-sans text-xl font-semibold text-inner-text md:text-2xl">公司基本信息</h2>
        <dl className="mt-8 grid gap-4 md:grid-cols-2">
          {t.about.facts.map((fact) => (
            <InnerCard key={fact.label}>
              <dt className="font-sans text-[11px] inner-gold-label">
                {fact.label}
              </dt>
              <dd className="mt-3 text-sm leading-relaxed text-inner-muted">{fact.value}</dd>
            </InnerCard>
          ))}
        </dl>
      </section>

      <section className="mb-14">
        <h2 className="font-sans text-xl font-semibold text-inner-text md:text-2xl">公司定位</h2>
        <InnerCard accent className="mt-8 max-w-3xl">
          <p className="text-base leading-relaxed text-inner-text">{t.about.positioning}</p>
        </InnerCard>
      </section>

      <section className="mb-14">
        <h2 className="font-sans text-xl font-semibold text-inner-text md:text-2xl">{t.about.subtitle}</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {t.about.pillars.map((pillar) => (
            <InnerCard key={pillar.title} hover>
              <h3 className="font-sans text-lg font-semibold text-inner-text">{pillar.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-inner-muted">{pillar.description}</p>
            </InnerCard>
          ))}
        </div>
      </section>

      <section className="mb-14">
        <h2 className="font-sans text-xl font-semibold text-inner-text md:text-2xl">六大顾问服务模块</h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-inner-muted">
          {t.pages.servicesHub.intro}
        </p>
        <ul className="mt-8 grid gap-3 md:grid-cols-2">
          {serviceSlugs.map((slug, i) => {
            const mod = t.pages.serviceModules[slug];
            return (
              <li key={slug}>
                <Link
                  href={routes.service(slug)}
                  className="group flex items-start justify-between gap-4 rounded-sm border border-inner-border bg-inner-surface p-4 transition-all hover:border-gold/35 hover:shadow-[0_8px_24px_-12px_rgba(5,17,31,0.1)]"
                >
                  <div>
                    <p className="font-sans text-[11px] inner-gold-label tracking-[0.16em]">
                      {t.solutions.items[i].category}
                    </p>
                    <p className="mt-1 font-sans text-base font-medium text-inner-text group-hover:text-gold-vi">
                      {mod.hero.title}
                    </p>
                  </div>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-gold" />
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <div className="flex flex-wrap gap-4 border-t border-inner-border pt-12">
        <Button variant="primary" href={routes.contact}>
          {t.commonPage.contactUs}
        </Button>
        <Button variant="innerSecondary" href={routes.services}>
          {t.nav.services}
        </Button>
      </div>
    </PageContent>
  );
}

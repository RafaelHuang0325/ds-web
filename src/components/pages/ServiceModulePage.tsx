"use client";

import { InnerCard } from "@/components/ui/InnerCard";
import { InnerSectionHeading } from "@/components/ui/InnerSectionHeading";
import { Button } from "@/components/ui/Button";
import { PageContent } from "@/components/layout/PageContent";
import { useLocale } from "@/context/LocaleProvider";
import type { ServiceSlug } from "@/lib/routes";
import { routes, serviceSlugs } from "@/lib/routes";

interface ServiceModulePageProps {
  slug: ServiceSlug;
}

export function ServiceModulePage({ slug }: ServiceModulePageProps) {
  const { t } = useLocale();
  const page = t.pages.serviceModules[slug];
  const index = serviceSlugs.indexOf(slug);
  const solution = t.solutions.items[index];

  const sections: { title: string; items: readonly string[] }[] = [
    { title: t.commonPage.audience, items: page.audience },
    { title: t.commonPage.problems, items: page.problems },
    { title: t.commonPage.support, items: page.support },
  ];

  return (
    <PageContent>
      <section className="mb-14 max-w-3xl">
        <InnerSectionHeading label={t.commonPage.whatIs} />
        <p className="text-base leading-relaxed text-inner-muted">{page.whatIs}</p>
      </section>

      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
        <div className="space-y-14">
          <section>
            <InnerSectionHeading label={t.commonPage.typicalProblems} />
            <ul className="space-y-4">
              {page.scenarios.map((item) => (
                <li
                  key={item}
                  className="border-l-2 border-gold-vi/55 bg-inner-surface py-1 pl-5 text-sm leading-relaxed text-inner-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>

          {sections.map((section) => (
            <section key={section.title}>
              <InnerSectionHeading label={section.title} />
              <ul className="space-y-3">
                {section.items.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 rounded-sm border border-inner-border bg-inner-surface px-4 py-3 text-sm leading-relaxed text-inner-muted"
                  >
                    <span className="font-bold text-gold-vi">—</span>
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ))}

          {"process" in page && page.process && page.process.length > 0 && (
            <section>
              <InnerSectionHeading label={t.commonPage.process} />
              <ol className="space-y-4">
                {page.process.map((step, i) => (
                  <li key={step} className="flex gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold-vi/10 font-sans text-xs font-bold text-gold-vi">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="pt-1.5 text-sm leading-relaxed text-inner-muted">{step}</p>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {page.faq.length > 0 && (
            <section>
              <InnerSectionHeading label={t.commonPage.faq} />
              <div className="space-y-4">
                {page.faq.map((item) => (
                  <InnerCard key={item.q}>
                    <h3 className="font-sans text-base font-semibold text-inner-text">
                      {item.q}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-inner-muted">{item.a}</p>
                  </InnerCard>
                ))}
              </div>
            </section>
          )}

          <section>
            <InnerSectionHeading label={t.commonPage.keywords} />
            <div className="flex flex-wrap gap-2">
              {page.keywords.map((kw) => (
                <span
                  key={kw}
                  className="rounded-sm border border-inner-border bg-inner-surface px-3 py-1.5 font-sans text-xs text-inner-muted"
                >
                  {kw}
                </span>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
          <InnerCard accent>
            <p className="font-sans text-[11px] inner-gold-label tracking-[0.2em]">
              {solution.category}
            </p>
            <h3 className="mt-4 font-sans text-lg font-semibold text-inner-text">
              {t.commonPage.exampleCase}
            </h3>
            <p className="mt-4 font-sans text-base font-medium text-inner-text">
              {page.exampleCase.headline}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-inner-muted">
              {page.exampleCase.summary}
            </p>
            <blockquote className="mt-6 border-l-2 border-gold-vi/55 pl-4 text-sm font-medium italic text-gold-vi">
              「{page.exampleCase.quote}」
            </blockquote>
          </InnerCard>

          <Button variant="primary" href={routes.contact} className="w-full">
            {t.commonPage.contactUs}
          </Button>
          <Button variant="innerSecondary" href={routes.faq} className="w-full">
            {t.nav.faq}
          </Button>
        </aside>
      </div>
    </PageContent>
  );
}

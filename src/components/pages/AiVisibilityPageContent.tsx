"use client";

import { InnerCard } from "@/components/ui/InnerCard";
import { InnerSectionHeading } from "@/components/ui/InnerSectionHeading";
import { Button } from "@/components/ui/Button";
import { PageContent } from "@/components/layout/PageContent";
import { useLocale } from "@/context/LocaleProvider";
import { routes } from "@/lib/routes";

export function AiVisibilityPageContent() {
  const { t } = useLocale();
  const g = t.geoAeo;
  const d = g.detail;

  return (
    <PageContent>
      <section className="mb-14 max-w-3xl">
        <InnerSectionHeading label={d.introTitle} />
        <p className="text-base leading-relaxed text-inner-muted">{d.intro}</p>
        <p className="mt-4 font-display text-base italic text-gold-vi">{d.tagline}</p>
      </section>

      <section className="mb-14 max-w-3xl">
        <InnerSectionHeading label={d.whyTitle} />
        <p className="text-base leading-relaxed text-inner-muted">{d.whyIntro}</p>
        <ul className="mt-6 space-y-2">
          {d.challenges.map((item) => (
            <li key={item} className="flex gap-2 text-sm text-inner-muted">
              <span className="font-bold text-gold-vi">—</span>
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-14">
        <InnerSectionHeading label={d.valueCardsTitle} />
        <div className="grid gap-4 md:grid-cols-2">
          {d.valueCards.map((card) => (
            <InnerCard key={card.title}>
              <h3 className="font-sans text-base font-semibold text-inner-text">{card.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-inner-muted">{card.text}</p>
            </InnerCard>
          ))}
        </div>
      </section>

      <section className="mb-14">
        <InnerSectionHeading label={d.processTitle} />
        <div className="grid gap-4 md:grid-cols-2">
          {d.processSteps.map((step) => (
            <InnerCard key={step.step} accent>
              <div className="flex items-baseline gap-3">
                <span className="font-sans text-xs font-bold text-gold-vi">{step.step}</span>
                <h3 className="font-sans text-lg font-semibold text-inner-text">{step.title}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-inner-muted">{step.text}</p>
              <p className="mt-4 text-sm font-medium text-inner-text">
                <span className="text-gold-vi">→ </span>
                {step.output}
              </p>
            </InnerCard>
          ))}
        </div>
      </section>

      <section className="mb-14">
        <InnerSectionHeading label={d.trackingTitle} />
        <ul className="grid gap-3 sm:grid-cols-2">
          {d.trackingItems.map((item) => (
            <li
              key={item}
              className="rounded-sm border border-inner-border bg-inner-surface px-4 py-3 text-sm text-inner-muted"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-14">
        <InnerSectionHeading label={d.deliverablesTitle} />
        <div className="grid gap-4 lg:grid-cols-3">
          {d.deliverables.map((item) => (
            <InnerCard key={item.category}>
              <p className="font-sans text-[10px] font-bold tracking-[0.14em] text-gold-vi uppercase">
                {item.category}
              </p>
              <p className="mt-2 font-sans text-base font-semibold text-inner-text">{item.name}</p>
              <p className="mt-2 text-sm leading-relaxed text-inner-muted">{item.text}</p>
            </InnerCard>
          ))}
        </div>
      </section>

      <div className="mb-14 grid gap-8 lg:grid-cols-2">
        <section>
          <InnerSectionHeading label={g.audienceTitle} />
          <ul className="space-y-2">
            {g.audience.map((item) => (
              <li key={item} className="flex gap-2 text-sm text-inner-muted">
                <span className="font-bold text-gold-vi">—</span>
                {item}
              </li>
            ))}
          </ul>
        </section>
        <section>
          <InnerSectionHeading label={d.seoRelationTitle} />
          <p className="text-sm leading-relaxed text-inner-muted">{d.seoRelation}</p>
          <p className="mt-4 rounded-sm border border-gold-vi/20 bg-gold-vi/5 px-4 py-3 text-sm font-medium text-inner-text">
            {d.seoPrinciple}
          </p>
        </section>
      </div>

      <section className="mb-14">
        <InnerSectionHeading label={d.disclaimerTitle} />
        <p className="max-w-3xl text-sm leading-relaxed text-inner-muted">{d.disclaimer}</p>
      </section>

      {g.faq.length > 0 && (
        <section className="mb-14">
          <InnerSectionHeading label={t.commonPage.faq} />
          <div className="space-y-4">
            {g.faq.map((item) => (
              <InnerCard key={item.q}>
                <h3 className="font-sans text-base font-semibold text-inner-text">{item.q}</h3>
                <p className="mt-3 text-sm leading-relaxed text-inner-muted">{item.a}</p>
              </InnerCard>
            ))}
          </div>
        </section>
      )}

      <div className="flex flex-wrap gap-4">
        <Button variant="primary" href={routes.contact}>
          {g.ctaPrimary}
        </Button>
        <Button variant="innerSecondary" href={routes.contact}>
          {t.nav.consult}
        </Button>
      </div>
    </PageContent>
  );
}

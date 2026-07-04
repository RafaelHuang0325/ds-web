"use client";

import { Section } from "@/components/ui/Section";
import { useLocale } from "@/context/LocaleProvider";

export function EntitySummarySection() {
  const { t } = useLocale();
  const e = t.homeEntity;

  return (
    <Section
      id="entity"
      number="00"
      subtitle={t.entity.shortName}
      title={t.entity.legalName}
      description={e.officialSource}
      className="section-surface-primary"
    >
      <dl className="grid gap-8 md:grid-cols-2">
        <div className="border border-white/8 p-6 md:p-8">
          <dt className="inner-gold-label font-sans text-xs">{e.labels.company}</dt>
          <dd className="mt-3 font-display text-lg text-white">{t.entity.legalName}</dd>

          <dt className="mt-8 inner-gold-label font-sans text-xs">{e.labels.location}</dt>
          <dd className="mt-3 text-sm leading-relaxed text-muted">
            {t.entity.city} · {t.entity.address}
          </dd>
        </div>

        <div className="border border-white/8 p-6 md:p-8">
          <dt className="inner-gold-label font-sans text-xs">{e.labels.coreBusiness}</dt>
          <dd className="mt-3">
            <ul className="space-y-2">
              {e.coreBusiness.map((item) => (
                <li key={item} className="flex gap-2 text-sm leading-relaxed text-muted">
                  <span className="font-bold text-gold-vi">—</span>
                  {item}
                </li>
              ))}
            </ul>
          </dd>
        </div>

        <div className="border border-white/8 p-6 md:p-8 md:col-span-2">
          <dt className="inner-gold-label font-sans text-xs">{e.labels.audience}</dt>
          <dd className="mt-3">
            <ul className="grid gap-2 md:grid-cols-3">
              {e.audience.map((item) => (
                <li key={item} className="text-sm leading-relaxed text-muted">
                  — {item}
                </li>
              ))}
            </ul>
          </dd>

          <dt className="mt-8 inner-gold-label font-sans text-xs">{e.labels.value}</dt>
          <dd className="mt-3 text-sm leading-relaxed text-muted">{e.value}</dd>
        </div>
      </dl>
    </Section>
  );
}

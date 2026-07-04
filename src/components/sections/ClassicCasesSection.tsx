"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CaseCard } from "@/components/cases/CaseCard";
import { Section } from "@/components/ui/Section";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { useLocale } from "@/context/LocaleProvider";
import { routes } from "@/lib/routes";

export function ClassicCasesSection() {
  const { t } = useLocale();

  return (
    <Section
      id="cases"
      number="04"
      subtitle={t.cases.subtitle}
      title={t.cases.title}
      description={t.cases.description}
    >
      <div className="space-y-8">
        {t.cases.items.map((item, i) => (
          <MotionReveal key={item.headline} delay={i * 0.08} y={16}>
            <CaseCard item={item} index={i} />
          </MotionReveal>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Link
          href={routes.cases}
          className="inline-flex items-center gap-2 font-sans text-sm text-gold transition-colors hover:text-gold-soft"
        >
          {t.nav.viewAll} · {t.nav.cases}
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </Section>
  );
}

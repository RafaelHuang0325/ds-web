"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Section } from "@/components/ui/Section";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { useLocale } from "@/context/LocaleProvider";
import { routes, serviceSlugs } from "@/lib/routes";

export function Solutions() {
  const { t } = useLocale();

  return (
    <Section
      id="solutions"
      number="02"
      subtitle={t.solutions.subtitle}
      title={t.solutions.title}
      description={t.solutions.description}
      className="lg:min-h-screen lg:flex lg:flex-col lg:justify-center"
    >
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {t.solutions.items.map((solution, i) => (
          <MotionReveal key={solution.title} delay={(i % 3) * 0.08} y={20}>
            <GlassCard className="group flex h-full flex-col">
              <p className="font-sans text-xs font-medium tracking-[0.15em] text-gold uppercase">
                {solution.category}
              </p>
              <h3 className="mt-4 font-display text-xl font-medium text-white transition-colors duration-300 group-hover:text-gold-soft">
                {solution.title}
              </h3>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                {solution.description}
              </p>
              <div className="mt-6 space-y-2 border-t border-white/8 pt-6">
                {solution.outcomes.map((outcome) => (
                  <p key={outcome} className="font-sans text-xs text-muted">
                    <span className="mr-2 text-gold">—</span>
                    {outcome}
                  </p>
                ))}
              </div>
              <Link
                href={routes.service(serviceSlugs[i])}
                className="mt-6 inline-flex items-center gap-1 font-sans text-sm text-gold transition-colors hover:text-gold-soft"
              >
                {t.common.exploreSolution}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </GlassCard>
          </MotionReveal>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Link
          href={routes.services}
          className="inline-flex items-center gap-2 font-sans text-sm text-gold transition-colors hover:text-gold-soft"
        >
          {t.nav.viewAll} · {t.nav.services}
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </Section>
  );
}

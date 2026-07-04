"use client";

import Link from "next/link";
import { ArrowUpRight, Building2, Compass, MapPin, Route } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Section } from "@/components/ui/Section";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { useLocale } from "@/context/LocaleProvider";
import { routes } from "@/lib/routes";

const pillarIcons = [Compass, Building2, MapPin, Route];

export function AboutSection() {
  const { t } = useLocale();

  return (
    <Section
      id="about"
      number="01"
      subtitle={t.about.subtitle}
      title={t.about.title}
      description={t.about.description}
    >
      <MotionReveal y={16} className="mb-12 border-l-2 border-gold/50 bg-gold/5 py-6 pl-6 pr-4">
        <p className="font-display text-lg leading-relaxed text-white md:text-xl">
          {t.about.positioning}
        </p>
      </MotionReveal>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {t.about.pillars.map((pillar, i) => {
          const Icon = pillarIcons[i];
          return (
            <MotionReveal key={pillar.title} delay={i * 0.08} y={20}>
              <GlassCard className="h-full">
                <Icon className="mb-6 h-5 w-5 text-gold" strokeWidth={1.5} />
                <h3 className="font-display text-xl font-medium text-white">
                  {pillar.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {pillar.description}
                </p>
              </GlassCard>
            </MotionReveal>
          );
        })}
      </div>

      <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-white/8 pt-12">
        <div className="flex flex-wrap gap-3">
          {t.about.credentials.map((cred, i) => (
            <MotionReveal key={cred} delay={i * 0.05} y={0}>
              <span className="border border-white/8 bg-white/3 px-4 py-2 font-sans text-xs tracking-wide text-muted">
                {cred}
              </span>
            </MotionReveal>
          ))}
        </div>
        <Link
          href={routes.about}
          className="inline-flex items-center gap-2 font-sans text-sm text-gold transition-colors hover:text-gold-soft"
        >
          {t.commonPage.learnMore}
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </Section>
  );
}

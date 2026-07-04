"use client";

import { ArrowRight, Calendar } from "lucide-react";
import { SiteBackdrop } from "@/components/background/SiteBackdrop";
import { Button } from "@/components/ui/Button";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { useLocale } from "@/context/LocaleProvider";
import { routes } from "@/lib/routes";

export function ExecutiveCTA() {
  const { t } = useLocale();

  return (
    <section
      id="contact"
      aria-labelledby="cta-heading"
      className="relative overflow-hidden section-surface-dark py-24 md:py-32 lg:py-40"
    >
      <SiteBackdrop variant="hero" className="absolute inset-0 opacity-30 md:opacity-50" />
      <div className="absolute top-0 inset-x-0 z-[1] h-px bg-linear-to-r from-transparent via-gold/40 to-transparent" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center lg:px-8">
        <MotionReveal y={20}>
          <p className="mb-6 font-sans text-xs font-medium tracking-[0.2em] text-gold uppercase">
            {t.cta.label}
          </p>

          <h2
            id="cta-heading"
            className="font-display text-balance text-3xl font-medium leading-tight tracking-[-0.02em] text-white md:text-4xl lg:text-5xl"
          >
            {t.cta.title}
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            {t.cta.description}
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button variant="primary" size="lg" href={routes.contact}>
              <Calendar className="h-4 w-4" />
              {t.cta.primary}
            </Button>
            <Button variant="secondary" size="lg" href={routes.services}>
              {t.cta.secondary}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <p className="mt-8 font-sans text-xs text-muted">{t.cta.footnote}</p>
        </MotionReveal>
      </div>
    </section>
  );
}

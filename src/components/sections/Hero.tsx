"use client";

import { ArrowRight } from "lucide-react";
import { SiteBackdrop } from "@/components/background/SiteBackdrop";
import { Button } from "@/components/ui/Button";
import { GeoAeoHighlightSection } from "@/components/sections/GeoAeoHighlightSection";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { useLocale } from "@/context/LocaleProvider";
import { routes } from "@/lib/routes";

export function Hero() {
  const { t } = useLocale();

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative z-20 min-h-screen w-full overflow-visible"
    >
      <SiteBackdrop variant="hero" className="absolute inset-x-0 top-0 min-h-full sm:aspect-[1440/810] sm:min-h-0 lg:aspect-[1440/810]" />

      <div className="relative z-10 mx-auto w-full max-w-[1440px]">
        <div className="grid w-full gap-y-10 px-5 pb-4 pt-28 sm:px-10 sm:pt-32 lg:grid-cols-[minmax(0,582px)_minmax(0,1fr)] lg:gap-0 lg:px-[120px] lg:pb-0 lg:pt-[126px]">
          <MotionReveal immediate className="flex w-full flex-col items-center gap-3 text-center lg:items-start lg:text-left">
            <div className="mb-2 inline-flex items-center gap-2 border border-white/8 bg-white/3 px-3 py-1.5 backdrop-blur-sm lg:mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-gold ai-node-pulse" />
              <span className="font-sans text-[10px] font-medium tracking-[0.18em] text-muted uppercase sm:text-xs">
                {t.hero.badge}
              </span>
            </div>

            <h1
              id="hero-heading"
              className="w-full font-display text-[28px] font-medium leading-[1.15] tracking-[-0.02em] text-white sm:text-[36px] md:text-[44px] lg:text-[52px] lg:leading-[1.12]"
            >
              {t.hero.title}
            </h1>

            <p className="w-full font-display text-sm italic leading-snug text-white/80 sm:text-lg lg:text-xl">
              {t.hero.subtitle}
            </p>
          </MotionReveal>

          <MotionReveal immediate className="flex w-full flex-col items-center gap-6 lg:items-stretch lg:self-end lg:pl-14 lg:pt-[168px]">
            <p className="w-full max-w-[520px] text-pretty text-center font-sans text-base leading-relaxed text-muted sm:text-lg lg:max-w-none lg:text-left">
              {t.hero.description}
            </p>

            <div className="flex w-full max-w-md flex-col gap-3 sm:max-w-none">
              <div className="flex w-full flex-col gap-3 sm:flex-row">
                <Button
                  variant="primary"
                  size="lg"
                  href={routes.contact}
                  className="flex-1 max-sm:h-10 max-sm:rounded-[8px] max-sm:px-6 max-sm:text-sm sm:min-h-12"
                >
                  {t.hero.ctaPrimary}
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  href={routes.about}
                  className="flex-1 max-sm:h-10 max-sm:rounded-[8px] max-sm:px-6 max-sm:text-sm sm:min-h-12"
                >
                  {t.hero.ctaSecondary}
                </Button>
              </div>
              <a
                href={routes.services}
                className="inline-flex items-center justify-center gap-2 self-center font-sans text-sm text-gold transition-colors hover:text-gold-soft lg:self-start"
              >
                {t.hero.exploreLink}
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </MotionReveal>

          <div className="relative z-20 col-span-full mt-8 w-full pb-14 sm:mt-10 sm:pb-20 lg:mt-10 lg:pb-16">
            <GeoAeoHighlightSection embedded />
          </div>
        </div>
      </div>
    </section>
  );
}

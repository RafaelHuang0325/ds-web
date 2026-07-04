"use client";

import { StatBlock } from "@/components/ui/StatBlock";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { useLocale } from "@/context/LocaleProvider";

export function TrustStrip() {
  const { t } = useLocale();

  return (
    <section
      aria-labelledby="trust-strip-heading"
      className="relative z-10 w-full section-surface-primary lg:pt-8"
    >
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-[120px] lg:pb-16 lg:pt-12">
        <h2
          id="trust-strip-heading"
          className="mx-auto max-w-[720px] py-6 text-center font-display text-2xl font-medium leading-tight tracking-[-0.02em] text-white sm:py-8 sm:text-3xl lg:mb-10 lg:py-0 lg:text-[46px] lg:leading-[1.15]"
        >
          {t.trustStrip.title}
        </h2>

        <div className="relative overflow-hidden py-6">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-linear-to-r from-[#071B34]/90 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-linear-to-l from-[#071B34]/90 to-transparent" />
          <div className="flex animate-[scroll_50s_linear_infinite] gap-20 whitespace-nowrap">
            {[...t.clients, ...t.clients].map((client, i) => (
              <span
                key={`${client}-${i}`}
                className="font-display text-lg font-medium tracking-wide text-white/15 md:text-xl"
              >
                {client}
              </span>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-6 grid max-w-[1200px] grid-cols-2 gap-x-4 gap-y-10 sm:mt-10 lg:mt-12 lg:grid-cols-4 lg:gap-x-px">
          {t.trustStrip.stats.map((stat, i) => (
            <MotionReveal
              key={stat.label}
              delay={i * 0.06}
              y={12}
              className="flex flex-col items-center border-white/8 text-center lg:border-l lg:first:border-l-0 lg:px-6"
            >
              <StatBlock
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                className="items-center text-center [&_p]:text-center"
              />
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

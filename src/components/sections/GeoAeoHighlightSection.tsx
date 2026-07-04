"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { useLocale } from "@/context/LocaleProvider";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";

export function GeoAeoHighlightSection({ embedded = false }: { embedded?: boolean }) {
  const { t } = useLocale();
  const g = t.geoAeo;
  const home = g.home;

  const panel = (
    <GlassCard
      gold
      hover={false}
      className={cn("p-6 md:p-8 lg:p-10", embedded && "shadow-[0_24px_80px_-24px_rgba(0,0,0,0.55)]")}
    >
      {/* Header */}
      <div className={cn(!embedded && "mx-auto max-w-3xl text-center")}>
        <p className="font-sans text-[10px] font-bold tracking-[0.22em] text-gold uppercase sm:text-xs">
          {g.badge}
        </p>
        <h2
          id="ai-visibility-heading"
          className={cn(
            "mt-3 font-display font-medium leading-tight tracking-[-0.02em] text-white",
            embedded ? "text-xl sm:text-2xl lg:text-[2rem]" : "text-3xl md:text-4xl"
          )}
        >
          {g.title}
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">{g.summary}</p>
        <p className="mt-4 font-display text-base italic text-gold sm:text-lg">{home.tagline}</p>
      </div>

      {/* Four value cards */}
      <div className="mt-8 border-t border-white/8 pt-8">
        <p className="mb-4 font-sans text-[10px] font-bold tracking-[0.18em] text-gold uppercase">
          {home.valueCardsTitle}
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {home.valueCards.map((card) => (
            <div
              key={card.title}
              className="rounded-sm border border-white/8 bg-white/3 px-4 py-4"
            >
              <p className="font-sans text-sm font-semibold text-white">{card.title}</p>
              <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">{card.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Four-step loop */}
      <div className="mt-8 border-t border-white/8 pt-8">
        <p className="mb-4 font-sans text-[10px] font-bold tracking-[0.18em] text-gold uppercase">
          {home.processTitle}
        </p>
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {home.processSteps.map((step) => (
            <li
              key={step.step}
              className="rounded-sm border border-white/8 bg-white/3 px-3 py-4"
            >
              <span className="font-sans text-[10px] font-bold text-gold">{step.step}</span>
              <p className="mt-1 font-sans text-sm font-semibold text-white">{step.title}</p>
              <p className="mt-2 text-[11px] leading-relaxed text-muted sm:text-xs">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* Deliverables */}
      <div className="mt-8 border-t border-white/8 pt-8">
        <p className="mb-4 font-sans text-[10px] font-bold tracking-[0.18em] text-gold uppercase">
          {home.deliverablesTitle}
        </p>
        <div className="grid gap-3 lg:grid-cols-3">
          {home.deliverables.map((item) => (
            <div
              key={item.category}
              className="rounded-sm border border-white/8 bg-white/2 px-4 py-4"
            >
              <p className="font-sans text-[10px] font-bold tracking-[0.14em] text-gold uppercase">
                {item.category}
              </p>
              <p className="mt-2 font-sans text-sm font-semibold text-white">{item.name}</p>
              <p className="mt-2 text-xs leading-relaxed text-muted">{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA + disclaimer */}
      <div className="mt-8 flex flex-col gap-6 border-t border-white/8 pt-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button variant="primary" href={routes.contact}>
            {g.ctaPrimary}
          </Button>
          <Button variant="secondary" href={g.serviceLink}>
            {g.ctaSecondary}
            <ArrowUpRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <p className="mt-6 text-xs leading-relaxed text-muted/80">{home.disclaimer}</p>
    </GlassCard>
  );

  if (embedded) {
    return (
      <div id="ai-visibility" aria-labelledby="ai-visibility-heading" className="w-full">
        {panel}
      </div>
    );
  }

  return (
    <section
      id="ai-visibility"
      aria-labelledby="ai-visibility-heading"
      className="relative overflow-hidden border-y border-gold/15 section-surface-dark py-24 md:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(185,138,45,0.12),transparent_70%)]" />
      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-10 xl:px-[120px]">
        {panel}
        <p className="mt-6 text-center">
          <Link
            href={g.serviceLink}
            className="inline-flex items-center gap-1 font-sans text-sm font-semibold text-gold transition-colors hover:text-gold-soft"
          >
            {t.commonPage.learnMore}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </p>
      </div>
    </section>
  );
}

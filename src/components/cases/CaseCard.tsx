"use client";

import { Button } from "@/components/ui/Button";
import { InnerCard } from "@/components/ui/InnerCard";
import { PageContent } from "@/components/layout/PageContent";
import { useLocale } from "@/context/LocaleProvider";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";

type CaseItem = {
  headline: string;
  industry: string;
  tags: string;
  symptom: string;
  diagnosis: string;
  intervention: readonly string[];
  result: string;
  clientQuote?: string;
  principle: string;
};

export function CaseCard({
  item,
  index,
  variant = "dark",
}: {
  item: CaseItem;
  index: number;
  variant?: "dark" | "inner";
}) {
  const { t } = useLocale();
  const labels = t.cases.cardLabels;
  const isInner = variant === "inner";

  return (
    <article
      className={cn(
        isInner
          ? "rounded-sm border border-inner-border border-t-2 border-t-gold-vi bg-inner-surface p-8 shadow-[0_1px_2px_rgba(5,17,31,0.04)] md:p-10"
          : "glass-panel-gold p-8 md:p-10"
      )}
    >
      <div className="flex flex-wrap items-center gap-3">
        <span
          className={cn(
            "font-sans text-2xl font-bold",
            isInner ? "text-gold-vi" : "font-semibold text-gold/70"
          )}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <span
          className={cn(
            "border px-3 py-1 font-sans text-xs font-semibold",
            isInner
              ? "border-gold-vi/40 bg-gold-vi/8 text-gold-vi"
              : "border-gold/35 bg-gold/5 font-medium text-gold"
          )}
        >
          {item.industry}
        </span>
      </div>

      <h2
        className={cn(
          "mt-6 text-xl font-semibold md:text-2xl",
          isInner ? "font-sans text-inner-text" : "font-display font-medium text-white"
        )}
      >
        {item.headline}
      </h2>

      <p
        className={cn(
          "mt-3 font-sans text-xs tracking-wide",
          isInner ? "text-inner-muted" : "text-muted"
        )}
      >
        {labels.tags}：{item.tags}
      </p>

      <div className="mt-8 space-y-6">
        {(
          [
            [labels.symptom, item.symptom],
            [labels.diagnosis, item.diagnosis],
          ] as const
        ).map(([label, text]) => (
          <div key={label}>
            <p
              className={cn(
                "font-sans text-[11px] uppercase",
                isInner
                  ? "inner-gold-label tracking-[0.18em]"
                  : "font-semibold tracking-[0.18em] text-gold"
              )}
            >
              {label}
            </p>
            <p
              className={cn(
                "mt-2 text-sm leading-relaxed",
                isInner ? "text-inner-muted" : "text-muted"
              )}
            >
              {text}
            </p>
          </div>
        ))}

        <div>
          <p
            className={cn(
              "font-sans text-[11px] uppercase",
              isInner
                ? "inner-gold-label tracking-[0.18em]"
                : "font-semibold tracking-[0.18em] text-gold"
            )}
          >
            {labels.intervention}
          </p>
          <ul className="mt-3 space-y-2">
            {item.intervention.map((step) => (
              <li
                key={step}
                className={cn(
                  "flex gap-2 text-sm leading-relaxed",
                  isInner ? "text-inner-muted" : "text-muted"
                )}
              >
                <span className={isInner ? "font-bold text-gold-vi" : "text-gold"}>—</span>
                {step}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p
            className={cn(
              "font-sans text-[11px] uppercase",
              isInner
                ? "inner-gold-label tracking-[0.18em]"
                : "font-semibold tracking-[0.18em] text-gold"
            )}
          >
            {labels.result}
          </p>
          <p
            className={cn(
              "mt-2 text-sm leading-relaxed",
              isInner ? "text-inner-text" : "text-white/90"
            )}
          >
            {item.result}
          </p>
          {item.clientQuote && (
            <p className="mt-2 text-sm italic text-gold-vi">
              客户原话：「{item.clientQuote}」
            </p>
          )}
        </div>

        <div className="border-l-2 border-gold-vi/55 pl-4">
          <p
            className={cn(
              "font-sans text-[11px] uppercase",
              isInner
                ? "inner-gold-label tracking-[0.18em]"
                : "font-semibold tracking-[0.18em] text-gold"
            )}
          >
            {labels.principle}
          </p>
          <p
            className={cn(
              "mt-2 text-base font-medium",
              isInner ? "font-sans text-inner-text" : "font-display text-white"
            )}
          >
            「{item.principle}」
          </p>
        </div>
      </div>
    </article>
  );
}

export function CasesPageContent() {
  const { t } = useLocale();

  return (
    <PageContent>
      <p className="mb-10 max-w-3xl text-sm leading-relaxed text-inner-muted">
        {t.cases.sourceNote}
      </p>

      <div className="space-y-8">
        {t.cases.items.map((item, i) => (
          <CaseCard key={item.headline} item={item} index={i} variant="inner" />
        ))}
      </div>

      <div className="mt-12">
        <Button variant="primary" href={routes.contact}>
          {t.commonPage.contactUs}
        </Button>
      </div>
    </PageContent>
  );
}

"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Section } from "@/components/ui/Section";
import { useLocale } from "@/context/LocaleProvider";
import { resolveFaqAnswer, type FaqItem } from "@/lib/faq-answer";
import { routes } from "@/lib/routes";

export function FaqPreviewSection() {
  const { t } = useLocale();
  const preview = t.faq.items.slice(0, 3);

  return (
    <Section
      id="faq"
      number="05"
      subtitle={t.nav.faq}
      title={t.pages.faq.hero.title}
      description={t.pages.faq.hero.description}
      dark
    >
      <div className="space-y-4">
        {preview.map((item) => {
          const faqItem = item as FaqItem;
          const answer = resolveFaqAnswer(faqItem, t.faq.contactLabels);
          return (
            <GlassCard key={item.q}>
              <h3 className="font-display text-lg font-medium text-white">{item.q}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{answer}</p>
              {faqItem.bullets && faqItem.bullets.length > 0 && (
                <ul className="mt-3 space-y-1">
                  {faqItem.bullets.slice(0, 2).map((bullet) => (
                    <li key={bullet} className="text-sm text-muted">
                      — {bullet}
                    </li>
                  ))}
                </ul>
              )}
            </GlassCard>
          );
        })}
      </div>
      <div className="mt-10 text-center">
        <Link
          href={routes.faq}
          className="inline-flex items-center gap-2 font-sans text-sm text-gold transition-colors hover:text-gold-soft"
        >
          {t.nav.viewAll} · {t.nav.faq}
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </Section>
  );
}

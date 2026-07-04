"use client";

import { useLocale } from "@/context/LocaleProvider";
import { fullFaqAnswer, type FaqItem } from "@/lib/faq-answer";

export function FaqPageJsonLd() {
  const { t } = useLocale();

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: fullFaqAnswer(item as FaqItem, t.faq.contactLabels),
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

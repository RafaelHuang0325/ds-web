"use client";

import { Button } from "@/components/ui/Button";
import { InnerCard } from "@/components/ui/InnerCard";
import { PageContent } from "@/components/layout/PageContent";
import { useLocale } from "@/context/LocaleProvider";
import { resolveFaqAnswer, fullFaqAnswer, type FaqItem } from "@/lib/faq-answer";
import { routes } from "@/lib/routes";

export function ContactPageContent() {
  const { t } = useLocale();
  const c = t.contact;
  const mailto =
    c.email && c.email !== "待补充" ? `mailto:${c.email}` : routes.contact;

  return (
    <PageContent>
      <section className="mb-12 max-w-3xl">
        <p className="text-base leading-relaxed text-inner-muted">{t.entity.standardDescription}</p>
        <p className="mt-4 text-sm font-semibold text-gold-vi">{c.note}</p>
      </section>

      <section aria-labelledby="contact-info-heading">
        <h2
          id="contact-info-heading"
          className="mb-6 font-sans text-xl font-semibold text-inner-text"
        >
          联系方式
        </h2>
        <dl className="grid gap-5 md:grid-cols-2">
          <InnerCard>
            <dt className="inner-gold-label font-sans text-[11px]">
              公司全称
            </dt>
            <dd className="mt-3 font-medium text-inner-text">{c.companyName}</dd>
          </InnerCard>
          <InnerCard>
            <dt className="inner-gold-label font-sans text-[11px]">
              所在城市
            </dt>
            <dd className="mt-3 font-medium text-inner-text">{c.city}</dd>
          </InnerCard>
          <InnerCard>
            <dt className="inner-gold-label font-sans text-[11px]">
              联系电话
            </dt>
            <dd className="mt-3 text-inner-muted">{c.phone}</dd>
          </InnerCard>
          <InnerCard>
            <dt className="inner-gold-label font-sans text-[11px]">
              邮箱
            </dt>
            <dd className="mt-3 text-inner-muted">{c.email}</dd>
          </InnerCard>
          <InnerCard className="md:col-span-2">
            <dt className="inner-gold-label font-sans text-[11px]">
              地址
            </dt>
            <dd className="mt-3 text-inner-muted">{c.address}</dd>
          </InnerCard>
        </dl>
      </section>

      <InnerCard accent className="mt-12 text-center">
        <p className="font-sans text-lg font-medium text-inner-text">{t.footer.description}</p>
        <Button variant="primary" href={mailto} className="mt-8">
          {c.formCta}
        </Button>
      </InnerCard>
    </PageContent>
  );
}

function FaqAnswerBody({
  item,
  contactLabels,
}: {
  item: FaqItem;
  contactLabels?: Parameters<typeof resolveFaqAnswer>[1];
}) {
  const answer = resolveFaqAnswer(item, contactLabels);

  return (
    <>
      <p className="text-sm leading-relaxed text-inner-muted md:text-base">{answer}</p>
      {item.bullets && item.bullets.length > 0 && (
        <ul className="mt-4 space-y-2">
          {item.bullets.map((bullet) => (
            <li
              key={bullet}
              className="flex gap-2 text-sm leading-relaxed text-inner-muted md:text-base"
            >
              <span className="font-bold text-gold-vi">—</span>
              {bullet}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export function FaqPageContent() {
  const { t } = useLocale();

  return (
    <PageContent>
      <p className="mb-4 max-w-3xl text-sm leading-relaxed text-inner-muted">{t.faq.intro}</p>
      <p className="mb-10 text-xs font-semibold tracking-wide text-gold-vi">{t.faq.sourceNote}</p>

      <div className="space-y-5">
        {t.faq.items.map((item, i) => {
          const faqItem = item as FaqItem;

          return (
            <article
              key={item.q}
              className="rounded-sm border border-inner-border border-t-2 border-t-gold-vi bg-inner-surface p-6 md:p-8"
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
            >
              <h2
                className="font-sans text-lg font-semibold text-inner-text md:text-xl"
                itemProp="name"
              >
                {String(i + 1).padStart(2, "0")}. {item.q}
              </h2>
              <div itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                <div className="mt-4">
                  <FaqAnswerBody item={faqItem} contactLabels={t.faq.contactLabels} />
                </div>
                <meta itemProp="text" content={fullFaqAnswer(faqItem, t.faq.contactLabels)} />
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-12 flex flex-wrap gap-4">
        <Button variant="primary" href={routes.contact}>
          {t.commonPage.contactUs}
        </Button>
        <Button variant="innerSecondary" href={routes.services}>
          {t.cta.secondary}
        </Button>
      </div>
    </PageContent>
  );
}

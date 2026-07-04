"use client";

import Link from "next/link";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { Button } from "@/components/ui/Button";
import { useLocale } from "@/context/LocaleProvider";
import { routes, serviceSlugs } from "@/lib/routes";

export function Footer() {
  const { t } = useLocale();

  const serviceLinks = serviceSlugs.map((slug, i) => ({
    label: t.solutions.items[i].title,
    href: routes.service(slug),
  }));

  const footerSections = [
    {
      category: t.footer.categories.company,
      links: [
        { label: t.footer.links.about, href: routes.about },
        { label: t.footer.links.faq, href: routes.faq },
        { label: t.footer.links.cases, href: routes.cases },
        { label: t.footer.links.contact, href: routes.contact },
      ],
    },
    {
      category: t.footer.categories.services,
      links: serviceLinks,
    },
    {
      category: t.footer.categories.support,
      links: [{ label: t.footer.links.services, href: routes.services }],
    },
  ];

  return (
    <footer className="relative border-t border-white/8 section-surface-dark">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 lg:py-20 xl:px-[120px]">
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href={routes.home} className="inline-flex">
              <BrandLogo
                size={44}
                variant="dark"
                wordmark={{
                  primary: t.entity.legalName,
                  secondary: t.common.brandTagline,
                }}
              />
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
              {t.footer.description}
            </p>
            <div className="mt-6 space-y-2 text-sm text-muted">
              <p>{t.entity.city} · {t.entity.address}</p>
              <p>{t.nav.contact}：{t.entity.phone}</p>
              <p>{t.entity.email}</p>
            </div>
            <div className="mt-8">
              <Button variant="secondary" href={routes.contact}>
                {t.common.contactUs}
              </Button>
            </div>
          </div>

          {footerSections.map((section) => (
            <div key={section.category}>
              <h3 className="font-sans text-xs font-medium tracking-[0.15em] text-white uppercase">
                {section.category}
              </h3>
              <ul className="mt-4 space-y-3">
                {section.links.map((link) => (
                  <li key={`${section.category}-${link.href}-${link.label}`}>
                    <Link href={link.href} className="font-sans text-sm text-muted transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/8 pt-8 md:flex-row">
          <div className="text-center md:text-left">
            <p className="font-sans text-xs text-muted">
              © {new Date().getFullYear()} {t.entity.legalName}. {t.common.rights}
            </p>
            <p className="mt-1 font-sans text-xs text-muted">{t.footer.icp}</p>
          </div>
          <div className="flex gap-6">
            {[
              { label: t.footer.legal.privacy, href: "#" },
              { label: t.footer.legal.terms, href: "#" },
              { label: t.footer.legal.contact, href: routes.contact },
            ].map((item) => (
              <Link key={item.label} href={item.href} className="font-sans text-xs text-muted transition-colors hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

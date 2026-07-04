"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import Link from "next/link";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { NavDropdown } from "@/components/layout/NavDropdown";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { Button } from "@/components/ui/Button";
import { useLocale } from "@/context/LocaleProvider";
import { routes, serviceSlugs } from "@/lib/routes";
import { cn } from "@/lib/utils";

interface HeaderProps {
  variant?: "home" | "inner";
}

export function Header({ variant = "home" }: HeaderProps) {
  const { t } = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [animateHeader, setAnimateHeader] = useState(false);
  const isInner = variant === "inner";

  const serviceItems = [
    {
      label: t.geoAeo.hero.title,
      href: routes.aiVisibility,
      description: t.geoAeo.navDescription,
      featured: true,
      badge: t.geoAeo.badge,
    },
    ...serviceSlugs.map((slug, i) => ({
      label: t.solutions.items[i].title,
      href: routes.service(slug),
      description: t.solutions.items[i].description,
    })),
  ];

  useLayoutEffect(() => {
    if (isInner) return;
    setScrolled(window.scrollY > 24);
    const id = requestAnimationFrame(() => setAnimateHeader(true));
    return () => cancelAnimationFrame(id);
  }, [isInner]);

  useEffect(() => {
    if (isInner) return;
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isInner]);

  const solid = isInner || scrolled;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50",
        animateHeader && "transition-[background-color,border-color,box-shadow] duration-200",
        isInner
          ? "border-b border-inner-border bg-inner-surface/95 shadow-[0_1px_0_rgba(5,17,31,0.04)] backdrop-blur-xl"
          : solid
            ? "border-b border-white/6 bg-navy-dark/95 shadow-[0_8px_24px_-12px_rgba(5,17,31,0.45)]"
            : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-3 px-5 sm:px-10 xl:px-[120px]">
        <Link href={routes.home} className="group shrink-0">
          <BrandLogo
            size={42}
            variant={isInner ? "light" : "dark"}
            wordmark={{
              primary: t.common.brand,
              secondary: t.common.brandSub,
            }}
          />
        </Link>

        <nav
          aria-label={t.nav.primaryNav}
          className="hidden items-center gap-5 lg:flex xl:gap-7"
        >
          <Link
            href={routes.about}
            className={cn(
              "font-sans text-sm transition-colors duration-300",
              isInner
                ? "text-inner-muted hover:text-inner-text"
                : "text-muted hover:text-white"
            )}
          >
            {t.nav.about}
          </Link>

          <NavDropdown
            label={t.nav.services}
            href={routes.services}
            items={serviceItems}
            viewAllLabel={t.nav.viewAll}
            variant={isInner ? "light" : "dark"}
          />

          <Link
            href={routes.faq}
            className={cn(
              "font-sans text-sm transition-colors duration-300",
              isInner
                ? "text-inner-muted hover:text-inner-text"
                : "text-muted hover:text-white"
            )}
          >
            {t.nav.faq}
          </Link>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher variant={isInner ? "light" : "dark"} />
          <Button
            variant={isInner ? "innerGhost" : "ghost"}
            href={routes.contact}
            className="hidden md:inline-flex"
          >
            {t.nav.contact}
          </Button>
          <Button variant="primary" href={routes.contact}>
            {t.nav.consult}
          </Button>
        </div>
      </div>
    </header>
  );
}

import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BRAND } from "@/lib/brand";

interface PageShellProps {
  children: React.ReactNode;
  variant?: "home" | "inner";
}

export function PageShell({ children, variant = "inner" }: PageShellProps) {
  const isInner = variant === "inner";

  return (
    <>
      <Header variant={isInner ? "inner" : "home"} />
      <main
        className={
          isInner
            ? "inner-page-shell relative z-0 min-h-screen pt-20"
            : "relative z-0 min-h-screen pt-20"
        }
      >
        {children}
      </main>
      <Footer />
    </>
  );
}

interface PageHeroProps {
  title: string;
  description: string;
  breadcrumbs?: { label: string; href?: string }[];
}

export function PageHero({ title, description, breadcrumbs }: PageHeroProps) {
  return (
    <div className="relative overflow-hidden border-b border-inner-border inner-page-hero">
      <div className="vi-dot-pattern pointer-events-none absolute inset-0 opacity-50" />

      <div
        className="pointer-events-none absolute -right-6 top-1/2 hidden h-48 w-48 -translate-y-1/2 opacity-[0.07] md:block lg:right-16 lg:h-56 lg:w-56"
        aria-hidden
      >
        <Image src={BRAND.logoIcon} alt="" fill className="object-contain opacity-70" sizes="224px" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-5 py-12 sm:px-10 sm:py-16 xl:px-[120px]">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 font-sans text-xs text-inner-muted">
              {breadcrumbs.map((crumb, i) => (
                <li key={crumb.label} className="flex items-center gap-1.5">
                  {i > 0 && <span className="text-inner-border">/</span>}
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="transition-colors hover:text-gold-vi"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="font-medium text-inner-text">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="max-w-3xl">
          <h1 className="font-sans text-3xl font-semibold leading-[1.15] tracking-[-0.02em] text-inner-text md:text-4xl lg:text-[2.75rem]">
            {title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-inner-muted md:text-lg">
            {description}
          </p>
          <div className="mt-8 flex items-center gap-3">
            <span className="h-px w-12 bg-gold" />
            <span className="inner-gold-label font-sans text-[10px] tracking-[0.22em]">
              Dingshan Consulting
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

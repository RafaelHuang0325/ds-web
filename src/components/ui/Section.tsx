import { cn } from "@/lib/utils";

interface SectionProps {
  id: string;
  number: string;
  title: string;
  subtitle?: string;
  description?: string;
  className?: string;
  children: React.ReactNode;
  dark?: boolean;
}

export function Section({
  id,
  number,
  title,
  subtitle,
  description,
  className,
  children,
  dark = false,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn(
        "relative py-24 md:py-32 lg:py-40",
        dark ? "section-surface-dark" : "section-surface-primary",
        className
      )}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/8 to-transparent" />
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 xl:px-[120px]">
        <header className="mb-16 md:mb-20 lg:mb-24">
          <div className="mb-6 flex items-center gap-4">
            <span className="font-sans text-xs font-medium tracking-[0.2em] text-gold uppercase">
              {number}
            </span>
            <div className="h-px flex-1 max-w-24 bg-linear-to-r from-gold/60 to-transparent" />
          </div>
          {subtitle && (
            <p className="mb-4 font-sans text-sm font-medium tracking-wide text-muted uppercase">
              {subtitle}
            </p>
          )}
          <h2
            id={`${id}-heading`}
            className="font-display max-w-3xl text-3xl font-medium leading-[1.12] tracking-[-0.02em] text-white md:text-4xl lg:text-[46px] lg:leading-[1.15]"
          >
            {title}
          </h2>
          {description && (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
              {description}
            </p>
          )}
        </header>
        {children}
      </div>
    </section>
  );
}
